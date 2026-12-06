+++
title = 'Redis核心知识'
image = "cover.png"
date = 2026-11-01T20:50:49+08:00
draft = false
categories = ["Redis"]
tags = []
+++

---

## 认识 Redis

### 什么是 Redis？
　　Redis 是一种基于内存的数据库，对数据的读写操作都是在内存中完成，因此读写速度非常快，常用于缓存，消息队列、分布式锁等场景。<br>
　　Redis 提供了多种数据类型来支持不同的业务场景，比如 String(字符串)、Hash(哈希)、List (列表)、Set(集合)、Zset(有序集合)、Bitmaps（位图）、HyperLogLog（基数统计）、GEO（地理信息）、Stream（流），并且对数据类型的操作都是原子性的，因为执行命令由单线程负责的，不存在并发竞争的问题。<br>
　　除此之外，Redis 还支持事务、持久化、Lua 脚本、多种集群方案（主从复制模式、哨兵模式、切片群模式）、发布/订阅模式，内存淘汰机制、过期删除机制等等。<br>

### 为什么选择 Redis 而不是其他的缓存？
主要是因为 Redis 具备 高性能 和 高并发 两种特性。<br>
1、Redis 具备高性能<br>
　　假如用户第一次访问 MySQL 中的某些数据。这个过程会比较慢，因为是从硬盘上读取的。将该用户访问的数据缓存在 Redis 中，这样下一次再访问这些数据的时候就可以直接从缓存中获取了，操作 Redis 缓存就是直接操作内存，所以速度相当快。<br>
　　如果 MySQL 中的对应数据改变的之后，同步改变 Redis 缓存中相应的数据即可，不过这里会有 Redis 和 MySQL 双写一致性的问题，后面我们会提到。<br>
2、Redis 具备高并发<br>
　　单台设备的 Redis 的 QPS（Query Per Second，每秒钟处理完请求的次数） 是 MySQL 的 10 倍，Redis 单机的 QPS 能轻松破 10w，而 MySQL 单机的 QPS 很难破 1w。<br>
　　所以，直接访问 Redis 能够承受的请求是远远大于直接访问 MySQL 的，所以我们可以考虑把数据库中的部分数据转移到缓存中去，这样用户的一部分请求会直接到缓存这里而不用经过数据库。<br>

---

## Redis 数据结构

### String
　　String 是最基本的 key-value 结构，key 是唯一标识，value 是具体的值，value 其实不仅是字符串，也可以是数字（整数或浮点数），value 最多可以容纳的数据长度是 512M。<br>

![](20261130001.png)

使用 String 来缓存对象有两种方式：<br>
　　直接缓存整个对象的 JSON<br>
```lua
set user:1 '{"name":"Jack", "age":22}'
```
　　采用将 key 进行分离为 user:ID:属性，采用 mset 存储，用 mget 获取各属性值
```lua
mset user:1:name xiaolin user:1:age 18 user:2:name xiaomei user:2:age 20
```

因为 Redis 处理命令是单线程，所以执行命令的过程是原子的。因此 String 数据类型适合计数场景，比如计算访问次数、点赞、转发、库存数量等。<br>
```lua
-- 初始化文章的阅读量
> set aritcle:readcount:1001 0
OK
-- 阅读量 +1
> incr aritcle:readcount:1001
(integer) 1
-- 阅读量 +1
> incr aritcle:readcount:1001
(integer) 2
-- 阅读量 +1
> incr aritcle:readcount:1001
(integer) 3
-- 获取对应文章的阅读量
> get aritcle:readcount:1001
"3" 
```

set 命令有个 nx 参数可以实现 key 不存在才插入，可以用它来实现分布式锁：<br>
　　如果 key 不存在，则显示插入成功，可以用来表示加锁成功；<br>
　　如果 key 存在，则会显示插入失败，可以用来表示加锁失败。<br>
一般而言，还会对分布式锁加上过期时间，分布式锁的命令如下：<br>
```lua
set lock_key unique_value nx px 10000 
```
lock_key 就是 key 键<br>
unique_value 是客户端生成的唯一的标识<br>
nx 代表只在 lock_key 不存在时，才对 lock_key 进行设置操作<br>
px 10000 表示设置 lock_key 的过期时间为 10000ms，这是为了避免客户端发生异常而无法释放锁<br>
解锁的过程就是将 lock_key 键删除，但不能乱删，要保证执行操作的客户端就是加锁的客户端。<br>
所以解锁时，要先判断锁的 unique_value 是否为加锁客户端，是的话，才将 lock_key 键删除。<br>
可以看到，解锁是有两个操作，这时就需要 lua 脚本来保证解锁的原子性，因为 redis 在执行 lua 脚本时，可以以原子性的方式执行，保证了锁释放操作的原子性。<br>
```lua
-- 释放锁时，先比较 unique_value 是否相等，避免锁的误释放
if redis.call("get",keys[1]) == argv[1] then
    return redis.call("del",keys[1])
else
    return 0
end
```
这样一来，就通过使用 set 命令和 lua 脚本在 redis 单节点上完成了分布式锁的加锁和解锁。<br>

共享 Session 信息：通常我们在开发后台管理系统时，会使用 Session 来保存用户的会话（登录）状态，这些 Session 信息会被保存在服务器端，但这只适用于单系统应用，如果是分布式系统此模式将不再适用。<br>
例如：用户一的 Session 信息被存储在服务器一，但第二次访问时用户一被分配到服务器二，这个时候服务器并没有用户一的 Session 信息，就会出现需要重复登录的问题，问题在于分布式系统每次会把请求随机分配到不同的服务器。分布式系统单独存储 Session 流程图：<br>

![](20261202001.png)

因此需要借助 Redis 对这些 Session 信息进行统一的存储和管理，这样无论请求发送到那台服务器，服务器都会去同一个 Redis 获取相关的 Session 信息，这样就解决了分布式系统下 Session 存储的问题。分布式系统使用同一个 Redis 存储 Session 流程图：<br>

![](20261202002.png)


### List

List 列表是简单的字符串列表，按照插入顺序排序，可以从头部或尾部向 List 列表添加元素。<br>
列表的最大长度为 2^32 - 1，也即每个列表支持超过 40 亿个元素。<br>

![](20261202003.png)


基于 List 实现消息队列<br>
消息队列在存取消息时，必须要满足三个需求：消息保序、处理重复的消息和保证消息可靠性。<br>
1、如何满足消息保序需求？<br>
List 本身就是按先进先出的顺序对数据进行存取的，所以，如果使用 List 作为消息队列保存消息的话，就已经能满足消息保序的需求了。<br>
List 可以使用 lpush + rpop（或者反过来，rpush + lpop）命令实现消息队列。<br>

![](20261202004.png)

生产者使用 lpush 将消息插入到队列的头部，如果 key 不存在则会创建一个空的队列再插入消息。<br>
消费者使用 rpop 依次读取队列的消息，先进先出。<br>

不过，在消费者读取数据时，有一个潜在的性能风险点。在生产者往 List 中写入数据时，List 并不会主动地通知消费者有新消息写入，如果消费者想要及时处理消息，就需要在程序中不停地调用 rpop 命令（比如使用一个 while(1) 循环）。如果有新消息写入，rpop 命令就会返回结果，否则，rpop 命令返回空值，再继续循环。所以，即使没有新消息写入 List，消费者也要不停地调用 rpop 命令，这就会导致消费者程序的 CPU 一直消耗在执行 rpop 命令上，带来不必要的性能损失。<br>
为了解决这个问题，Redis 提供了 brpop 命令。brpop 命令也称为阻塞式读取，客户端在没有读到队列数据时，自动阻塞，直到有新的数据写入队列，再开始读取新数据。和消费者程序自己不停地调用 rpop 命令相比，这种方式能节省 CPU 开销。<br>

![](20261202005.png)

2、如何处理重复的消息？<br>
消费者要实现重复消息的判断，需要 2 个方面的要求：<br>
　　每个消息都有一个全局的 ID。<br>
　　消费者要记录已经处理过的消息的 ID。当收到一条消息后，消费者程序就可以对比收到的消息 ID 和记录的已处理过的消息 ID，来判断当前收到的消息有没有经过处理。如果已经处理过，那么，消费者程序就不再进行处理了。<br>

但是 List 并不会为每个消息生成 ID 号，所以我们需要自行为每个消息生成一个全局唯一 ID，生成之后，我们在用 lpush 命令把消息插入 List 时，需要在消息中包含这个全局唯一 ID。<br>
例如，我们执行以下命令，就把一条全局 ID 为 111000102、库存量为 99 的消息插入了消息队列：<br>
```lua
> lpush mq "111000102:stock:99"
(integer) 1 
```

3、如何保证消息可靠性？<br>
　　当消费者程序从 List 中读取一条消息后，List 就不会再留存这条消息了。所以，如果消费者程序在处理消息的过程出现了故障或宕机，就会导致消息没有处理完成，那么，消费者程序再次启动后，就没法再次从 List 中读取消息了。为了留存消息，List 类型提供了 brpoplpush 命令，这个命令的作用是让消费者程序从一个 List 中读取消息，同时，Redis 会把这个消息再插入到另一个 List（可以叫作备份 List）留存。这样一来，如果消费者程序读了消息但没能正常处理，等它重启后，就可以从备份 List 中重新读取消息并进行处理了。<br>

List 作为消息队列有什么缺陷？<br>
　　List 不支持多个消费者消费同一条消息，因为一旦消费者拉取一条消息后，这条消息就从 List 中删除了，无法被其它消费者再次消费。要实现一条消息可以被多个消费者消费，那么就要将多个消费者组成一个消费组，使得多个消费者可以消费同一条消息，但是 List 类型并不支持消费组的实现。<br>


### Hash
Hash 是一个键值对（key - value）集合，适合存储对象。<br>
其中 value 的形式如：value = [ {field1 , value1} , ... , {fieldN , valueN} ]<br>

![](20261205001.png)

缓存对象：Hash 类型的（key , field , value）的结构与对象的（id , 属性 , 值）的结构相似，可以用来存储对象。
以用户信息为例：<br>
```lua
-- 存储一个哈希表uid:1的键值
> hmset uid:1 name tom age 15

-- 存储一个哈希表uid:2的键值
> hmset uid:2 name jerry age 13

-- 获取哈希表用户id为1中所有的键值
> hgetall uid:1
1) "name"
2) "Tom"
3) "age"
4) "15"
```

![](20261205002.png)

String + Json 也是存储对象的一种方式，那么存储对象时，到底用 String + json 还是用 Hash 呢？<br>
一般对象用 String + Json 存储，对象中某些频繁变化的属性可以考虑抽出来用 Hash 类型存储。<br>

### Set

Set 类型是一个 **无序并且唯一** 的键值集合，它的存储顺序不会按照插入的先后顺序进行存储。
一个集合最多可以存储 2^32 - 1 个元素。Set 类型除了支持集合内的增删改查，还支持多个集合取交集、并集、差集。<br>

![](20261205003.png)

Set 类型和 List 类型的区别如下：<br>
　　List 可以存储重复元素，Set 只能存储非重复元素。<br>
　　List 是按照元素的先后顺序存储元素的，而 Set 则是无序方式存储元素的。<br>

点赞：Set 类型可以保证一个用户只能点一个赞。例如：key 是文章 id , value 是用户 id<br>
```lua
-- uid:1、uid:2、uid:3 三个用户分别对 article:1 文章点赞

-- uid:1 用户对文章 article:1 点赞
> sadd article:1 uid:1
(integer) 1

-- uid:2 用户对文章 article:1 点赞
> sadd article:1 uid:2
(integer) 1

-- uid:3 用户对文章 article:1 点赞
> sadd article:1 uid:3
(integer) 1 

-- uid:1 取消了对 article:1 文章点赞
> srem article:1 uid:1
(integer) 1 

-- 获取 article:1 文章所有点赞用户
> smembers article:1
1) "uid:3"
2) "uid:2"

-- 获取 article:1 文章的点赞用户数量
> scard article:1
(integer) 2

-- 判断用户 uid:1 是否对文章 article:1 点赞
-- 返回0说明没点赞，返回1则说明点赞了 
> sismember article:1 uid:1
(integer) 0
```


共同关注：Set 类型支持交集运算，所以可以用来计算共同关注的好友、公众号等。<br>
例如：key 是用户 id , value 是已关注的公众号的 id<br>
```lua
-- uid:1 用户关注公众号 id 为 5、6、7、8、9
> sadd uid:1 5 6 7 8 9
(integer) 5

-- uid:2 用户关注公众号 id 为 7、8、9、10、11
> sadd uid:2 7 8 9 10 11
(integer) 5

-- 获取 uid:1 和 uid:2 共同关注的公众号
> sinter uid:1 uid:2
1) "7"
2) "8"
3) "9"

-- 给 uid:2 推荐 uid:1 关注的公众号
> sdiff uid:1 uid:2
1) "5"
2) "6"

-- 验证某个公众号是否同时被 uid:1 或 uid:2 关注
> sismember uid:1 5
(integer) 1
-- 返回1，说明关注了
> sismember uid:2 5
(integer) 0
-- 返回0，说明没关注 
```

抽奖活动：存储某活动中中奖的用户名，Set 类型因为有去重功能，可以保证同一个用户不会中奖两次。<br>
例如：key 是抽奖活动名，value 是员工名称<br>
```lua
-- 把所有员工名称放入抽奖箱
>sadd lucky Tom Jerry John Sean Marry Lindy Sary Mark
(integer) 5

-- 如果允许重复中奖，可以使用 srandmember 命令 srandmember key [count]
-- 从集合 key 中随机选出 count 个元素，元素不从 key 中删除

-- 抽取 1 个一等奖
> srandmember lucky 1
1) "Tom"

-- 抽取 2 个二等奖
> srandmember lucky 2
1) "Mark"
2) "Jerry"

-- 抽取 3 个三等奖
> srandmember lucky 3
1) "Sary"
2) "Tom"
3) "Jerry"

-- 如果不允许重复中奖，可以使用 spop 命令 spop key [count]
-- 从集合 key 中随机选出 count 个元素，元素从 key 中删除

-- 抽取一等奖1个
> spop lucky 1
1) "Sary"

-- 抽取二等奖2个
> spop lucky 2
1) "Jerry"
2) "Mark"

-- 抽取三等奖3个
> spop lucky 3
1) "John"
2) "Sean"
3) "Lindy" 
```


### Zset

Zset 类型（有序集合类型）相比于 Set 类型多了一个排序属性 score（分值），对于有序集合 ZSet 来说，每个存储元素相当于有两个值组成的，一个是有序集合的元素值，一个是排序值。有序集合保留了集合不能有重复成员的特性（分值可以重复），但不同的是，有序集合中的元素可以排序。<br>

![](20261205004.png)

排行榜：有序集合比较典型的使用场景就是排行榜。<br>
以文章点赞排名为例，小林发表了五篇文章，分别获得赞为 200、40、100、50、150<br>
```lua
-- 往有序集合key中加入带分值元素
> zadd key score member

-- arcticle:1 文章获得了200个赞
> zadd user:xiaolin:ranking 200 arcticle:1
(integer) 1

-- arcticle:2 文章获得了40个赞
> zadd user:xiaolin:ranking 40 arcticle:2
(integer) 1

-- arcticle:3 文章获得了100个赞
> zadd user:xiaolin:ranking 100 arcticle:3
(integer) 1

-- arcticle:4 文章获得了50个赞
> zadd user:xiaolin:ranking 50 arcticle:4
(integer) 1

-- arcticle:5 文章获得了150个赞
> zadd user:xiaolin:ranking 150 arcticle:5
(integer) 1 

-- 为有序集合 key 中元素 member 的分值加上 increment
> zincrby key increment member

-- 文章 arcticle:4 新增一个赞
> zincrby user:xiaolin:ranking 1 arcticle:4
"51"

-- 返回有序集合 key 中元素 member 的分值
> zscore key member

-- 查看某篇文章的赞数
> zscore user:xiaolin:ranking arcticle:4
"50" 

-- 倒序获取有序集合 key 从 start 下标到 stop 下标的元素
-- withscores 表示把 score 也显示出来
> zrevrange key start stop [withscores]

-- 获取小林文章赞数最多的 3 篇文章
> zrevrange user:xiaolin:ranking 0 2 withscores
1) "arcticle:1"
2) "200"
3) "arcticle:5"
4) "150"
5) "arcticle:3"
6) "100"

-- 返回有序集合中指定分数区间内的成员，分数由低到高排序
> zrangebyscore key min max [withscores] [limit offset count]

-- 获取小林 100 赞到 200 赞的文章
> zrangebyscore user:xiaolin:ranking 100 200 withscores
1) "arcticle:3"
2) "100"
3) "arcticle:5"
4) "150"
5) "arcticle:1"
6) "200"
```

电话排序：将电话号码存储到 ZSet 中，根据需要来获取号段<br>
```lua
> zadd phone 0 13100111100 0 13110114300 0 13132110901
(integer) 3

> zadd phone 0 13200111100 0 13210414300 0 13252110901
(integer) 3

> zadd phone 0 13300111100 0 13310414300 0 13352110901
(integer) 3

-- 返回指定成员区间内的成员，按字典正序排列, 分数必须相同
> zrangebylex key min max [LIMIT offset count]

-- 获取所有号码
-- - 字典序最小值（表示字符串的最开头，相当于无限小）
-- + 字典序最大值（表示字符串的最末尾，相当于无限大）
> zrangebylex phone - +
1) "13100111100"
2) "13110114300"
3) "13132110901"
4) "13200111100"
5) "13210414300"
6) "13252110901"
7) "13300111100"
8) "13310414300"
9) "13352110901" 

-- 获取 132 号段的号码
-- [ ：包含 该边界
-- ( ：不包含 该边界
> zrangebylex phone [132 (133
1) "13200111100"
2) "13210414300"
3) "13252110901"

-- 获取 132、133 号段的号码
-- [132 字典序 >= 132，包含 132 开头
-- (134 字典序 < 134，不包含 134 开头
> zrangebylex phone [132 (134
1) "13200111100"
2) "13210414300"
3) "13252110901"
4) "13300111100"
5) "13310414300"
6) "13352110901"
```

姓名排序
```lua
> zadd names 0 Toumas 0 Jake 0 Bluetuo 0 Gaodeng 0 Aimini 0 Aidehua
(integer) 6

-- 获取所有人的名字
> zrangebylex names - +
1) "Aidehua"
2) "Aimini"
3) "Bluetuo"
4) "Gaodeng"
5) "Jake"
6) "Toumas"

-- 获取名字中大写字母 A 开头的所有人
> zrangebylex names [A (B
1) "Aidehua"
2) "Aimini"

-- 获取名字中大写字母 C 到 Z 的所有人
> zrangebylex names [C [Z
1) "Gaodeng"
2) "Jake"
3) "Toumas"
```

### BitMap
　　BitMap（位图），是一串连续的二进制数组（0 和 1），可以通过偏移量（offset）定位元素。BitMap 通过最小的单位 bit 来进行 0|1 的设置，表示某个元素的值或者状态，时间复杂度为 O(1)。由于 bit 是计算机中最小的单位，使用它进行储存将非常节省空间，特别适合一些数据量大且使用二值统计的场景。<br>
　　BitMap 类型非常适合二值状态统计的场景，这里的二值状态就是指集合元素的取值就只有 0 和 1 两种，在记录海量数据时，BitMap 能够有效地节省内存空间。<br>

![](20261205005.png)

签到统计：在签到打卡的场景中，只用记录签到（1）或未签到（0），所以它就是非常典型的二值状态。<br>
签到统计时，每个用户一天的签到用 1 个 bit 位就能表示，一个月（假设是 31 天）的签到情况用 31 个 bit 位就可以，而一年的签到也只需要用 365 个 bit 位，根本不用太复杂的集合类型。<br>
```lua
-- 设置值，其中 value 只能是 0 和 1
setbit key offset value
-- 获取值
getbit key offset
-- 获取指定范围内值为 1 的个数
-- start 和 stop 以字节为单位
bitcount key start stop

-- 偏移量 offset = 日期 - 1
-- 6 月 1 号 → offset = 0
-- 6 月 2 号 → offset = 1
-- 6 月 3 号 → offset = 2

-- 假设要统计 id=100 的用户在 2022 年 6 月份的签到情况
-- 第一步，执行下面的命令，记录该用户 6 月 3 号已签到
setbit uid:sign:100:202206 2 1 
-- 第二步，检查该用户 6 月 3 日是否签到
getbit uid:sign:100:202206 2 
-- 第三步，统计该用户在 6 月份的签到次数
bitcount uid:sign:100:202206 
-- 这样就知道该用户在 6 月份的签到情况了
```

如何统计这个月首次打卡时间？<br>
```lua
-- 返回指定 key 中第一次出现指定 value(0/1) 的位置
-- 通过可选的 start 参数和 stop 参数指定要检测的范围
bitpos [key] [value] [start] [stop]

-- 获取 id=100 在 2022 年 6 月份首次打卡日期
bitpos uid:sign:100:202206 1
-- 注意：bitpos 返回的是 bit 的偏移量 offset，不是自然日期号，需要 +1 才是几号
```

　　判断用户登陆态：bitmap 提供了 getbit、setbit 操作，通过一个偏移值 offset 对 bit 数组的 offset 位置的 bit 位进行读写操作，需要注意的是 offset 从 0 开始。<br>
　　只需要一个 key = login_status 表示存储用户登陆状态集合数据，将用户 id 作为 offset，在线就设置为 1，下线设置 0。通过 getbit 判断对应的用户是否在线。5000 万用户只需要 6 mb 的空间。<br>
```lua
-- 判断 id=10086 的用户的登陆情况

-- 第一步，执行以下指令，表示用户已登录
setbit login_status 10086 1
-- 第二步，检查该用户是否登陆，返回值 1 表示已登录
getbit login_status 10086
-- 第三步，登出，将 offset 对应的 value 设置成 0
setbit login_status 10086 0
```

如何统计这连续 7 天连续打卡用户总数？<br>
　　把每天的日期作为 BitMap 的 key，userId 作为 offset，若是打卡则将 offset 位置的 bit 设置成 1。key 对应的集合的每个 bit 位的数据则是一个用户在该日期的打卡记录。<br>
　　一共有 7 个这样的 BitMap，如果能对这 7 个 BitMap 的对应的 bit 位做「与」运算。同样的 UserID offset 都是一样的，当一个 userID 在 7 个 BitMap 对应对应的 offset 位置的 bit = 1 就说明该用户 7 天连续打卡。<br>
　　结果保存到一个新 BitMap 中，再通过 bitcount 统计 bit = 1 的个数便得到了连续打卡 7 天的用户总数了。<br>
```lua
-- 对一个或者多个 key 的 BitMap 进行位元操作
bitop [operations] [result] key1 [key2 ...]
-- operation 可以是 与运算and、或运算OR、异或NOT、取反XOR
-- result 计算的结果，会存储在该key中
-- key1 key2 ... 参与运算的key，可以有多个，空格分割，not运算只能一个key
-- 当 bitop 处理不同长度的字符串时，较短的那个字符串所缺少的部分会被看作 0。
-- 返回值是保存到 destkey 的字符串的长度（以字节为单位），和输入 key 中最长的字符串长度相等。

-- 当 bitop 处理不同长度的字符串时，较短的那个字符串所缺少的部分会被看作 0。
-- 空的 key 也被看作是包含 0 的字符串序列。
-- 假设统计 3 天连续打卡的用户数，
-- 则是将三个 bitmap 进行 与运算and 操作，
-- 并将结果保存到 destmap 中，接着对 destmap 执行 bitcount 统计。
bitop and destmap bitmap:01 bitmap:02 bitmap:03
bitcount destmap
-- 即使一天产生一个亿的数据，BitMap 占用的内存也不大，大约占 12 MB 的内存（10^8/8/1024/1024），
-- 7 天的 BitMap 的内存开销约为 84 MB。
-- 最好给 BitMap 设置过期时间，让 Redis 删除过期的打卡数据，节省内存。
```


### HyperLogLog
　　HyperLogLog 是一种用于「统计基数」的数据集合类型，基数统计就是指统计一个集合中不重复的元素个数。但要注意，HyperLogLog 是统计规则是基于概率完成的，不是非常准确，标准误算率是 0.81%。简单来说 HyperLogLog 提供不精确的去重计数。<br>
　　HyperLogLog 的优点是，在输入元素的数量或者体积非常非常大时，计算基数所需的内存空间总是固定的、并且是很小的。在 Redis 里面，每个 HyperLogLog 键只需要花费 12 KB 内存，就可以计算接近 2^64 个不同元素的基数，和元素越多就越耗费内存的 Set 和 Hash 类型相比，HyperLogLog 就非常节省空间。<br>

　　百万级网页 UV 计数：HyperLogLog 非常适合统计百万级以上的网页 UV 的场景。UV（独立访客数）：在统计周期内，访问这个网页的去重之后的用户数量。同一个用户不管刷新、打开多少次，只算 1 个人。<br>
```lua
-- 添加指定元素到 HyperLogLog 中
pfadd key element [element ...]

-- 返回给定 HyperLogLog 的基数估算值
pfcount key [key ...]

-- 将多个 HyperLogLog 合并为一个 HyperLogLog
pfmerge destkey sourcekey [sourcekey ...]


-- 把访问页面的每个用户都添加到 HyperLogLog 中
pfadd page1:uv user1 user2 user3 user4 user5 
-- 获得 page1 的 UV 值了
pfcount page1:uv 
```


### GEO
　　GEO 主要用于存储地理位置信息，并对存储的信息进行操作。在日常生活中，我们越来越依赖搜索附近的餐馆、在打车软件上叫车，这些都离不开基于位置信息服务（Location-Based Service，LBS）的应用。LBS 应用访问的数据是和人或物关联的一组经纬度信息，而且要能查询相邻的经纬度范围，GEO 就非常适合应用在 LBS 服务的场景中。<br>

　　以滴滴叫车的场景为例，介绍下具体如何使用 GEO 命令：GEOADD 和 GEORADIUS 这两个命令。<br>
```lua
-- 车辆id=33 经纬度位置是（116.034579，39.030452）
-- 可以用一个 GEO 集合保存所有车辆的经纬度，集合 key 是 cars:locations
-- 执行下面命令，就可以把 id=33 的车辆的当前经纬度位置存入 GEO 集合中
geoadd cars:locations 116.034579 39.030452 33 

-- 当用户想要寻找自己附近的网约车时，LBS 应用就可以使用 georadius 命令
-- LBS 应用执行下面的命令时，Redis 会根据输入的用户的经纬度信息（116.054579，39.030452）
-- 查找以这个经纬度为中心的 5 公里内的车辆信息，并返回给 LBS 应用
georadius cars:locations 116.054579 39.030452 5 km asc count 10 
```


### Stream
　　Stream 是Redis 专门为消息队列设计的数据类型。List 实现消息队列的方式不能重复消费，一个消息消费完就会被删除，而且生产者需要自行实现全局唯一 ID。基于以上问题，Redis便推出了 Stream 类型，用于完美地实现消息队列，它支持消息的持久化、支持自动生成全局唯一 ID、支持 ack 确认消息的模式、支持消费组模式等，让消息队列更加的稳定和可靠。<br>

　　消息队列：<br>
```lua
-- 生产者通过 XADD 命令插入一条消息
-- 为 mymq 的消息队列中插入一条消息，消息的键是 name，值是 xiaolin
-- * 表示让 Redis 为插入的数据自动生成一个全局唯一的 ID
> xadd mymq * name xiaolin
"1654254953808-0"
-- 插入成功后会返回全局唯一的 ID："1654254953808-0"
```
　　消息的全局唯一 ID 由两部分组成：<br>
　　　　第一部分 1654254953808 是数据插入时，以毫秒为单位计算的当前服务器时间<br>
　　　　第二部分表示插入消息在当前毫秒内的消息序号，这是从 0 开始编号的<br>
　　"1654254953808-0" 就表示在 1654254953808 毫秒内的第 1 条消息。<br>

　　消费者通过 XREAD 命令从消息队列中读取消息时，可以指定一个消息 ID，并从这个消息 ID 的下一条消息开始进行读取（注意是输入消息 ID 的下一条信息开始读取，不是查询输入 ID 的消息）。<br>
```lua
-- 从 ID 号为 1654254953807-0 的消息开始，读取后续的所有消息（示例中一共 1 条）
> xread streams mymq 1654254953807-0
1) 1) "mymq"
   2) 1) 1) "1654254953808-0"
         2) 1) "name"
            2) "xiaolin"
```
　　如果想要实现阻塞读（当没有数据时，阻塞住），可以调用 XRAED 时设定 BLOCK 配置项，实现类似于 BRPOP 的阻塞读取操作。<br>
```lua
-- 下面这命令，设置了 BLOCK 10000（毫秒）的配置项
-- 表明 XREAD 在读取最新消息时，如果没有消息到来，XREAD 将阻塞 10000 毫秒
-- $ 表示读取最新的消息
> xread block 10000 streams mymq $
(nil)
(10.00s)
```
　　Stream 的基础方法，使用 xadd 存入消息和 xread 循环阻塞读取消息的方式可以实现简易版的消息队列，交互流程如下图所示：

![](20261206001.png)

　　上述操作 List 也支持，接下来介绍 Stream 特有的功能。<br>
　　Stream 可以使用 XGROUP 创建消费组，创建消费组之后，Stream 可以使用 XREADGROUP 命令让消费组内的消费者读取消息。<br>
```lua
-- 创建两个消费组，这两个消费组消费的消息队列是 mymq，都指定从第一条消息开始读取
-- 创建一个名为 group1 的消费组，0-0 表示从第一条消息开始读取
> xgroup create mymq group1 0-0
OK
-- 创建一个名为 group2 的消费组，0-0 表示从第一条消息开始读取
> xgroup create mymq group2 0-0
OK 


-- 消费组 group1 内的消费者 consumer1 从 mymq 消息队列中读取所有消息
-- > 表示从第一条尚未被消费的消息开始读取
> xreadgroup group group1 consumer1 streams mymq >
1) 1) "mymq"
   2) 1) 1) "1654254953808-0"
         2) 1) "name"
            2) "xiaolin"
```

　　消息队列中的消息一旦被消费组里的一个消费者读取了，就不能再被该消费组内的其他消费者读取了，即同一个消费组里的消费者不能消费同一条消息。<br>
```lua
-- 执行完刚才的 XREADGROUP 命令后，再执行一次同样的命令，此时读到的就是空值
> xreadgroup group group1 consumer1 streams mymq >
(nil) 
```
　　但是，不同消费组的消费者可以消费同一条消息（但是有前提条件，创建消息组的时候，不同消费组指定了相同位置开始读取消息）。<br>
```lua
-- 刚才 group1 消费组里的 consumer1 消费者消费了一条 id 为 1654254953808-0 的消息
-- 现在用 group2 消费组里的 consumer1 消费者消费消息
> xreadgroup group group2 consumer1 streams mymq >
1) 1) "mymq"
   2) 1) 1) "1654254953808-0"
         2) 1) "name"
            2) "xiaolin"
```
　　因为创建两组的消费组都是从第一条消息开始读取，所以可以看到第二组的消费者依然可以消费 id 为 1654254953808-0 的这一条消息。因此，不同的消费组的消费者可以消费同一条消息。<br>
　　使用消费组的目的是让组内的多个消费者共同分担读取消息，所以通常会让每个消费者读取部分消息，从而实现消息读取负载在多个消费者间是均衡分布的。<br>
```lua
-- 执行下列命令，让 group2 中的 consumer1、2、3 各自读取一条消息

-- 让 group2 中的 consumer1 从 mymq 消息队列中消费一条消息
> xreadgroup group group2 consumer1 count 1 streams mymq >
1) 1) "mymq"
   2) 1) 1) "1654254953808-0"
         2) 1) "name"
            2) "xiaolin"

-- 让 group2 中的 consumer2 从 mymq 消息队列中消费一条消息
> xreadgroup group group2 consumer2 count 1 streams mymq >
1) 1) "mymq"
   2) 1) 1) "1654256265584-0"
         2) 1) "name"
            2) "xiaolincoding"

-- 让 group2 中的 consumer3 从 mymq 消息队列中消费一条消息
> xreadgroup group group2 consumer3 count 1 streams mymq >
1) 1) "mymq"
   2) 1) 1) "1654256271337-0"
         2) 1) "name"
            2) "Tom"
```

Stream 实现的消息队列，如何保证消费者在发生故障或宕机再次重启后，仍然可以读取未处理完的消息？<br>
　　Streams 会自动使用内部队列（也称为 Pending List）留存消费组里每个消费者读取的消息，直到消费者使用 XACK 命令通知 Streams 消息已经处理完成。消费确认增加了消息的可靠性，一般在业务处理完成之后，需要执行 XACK 命令确认消息已经被消费完成，整个流程的执行如下图所示：<br>

![](20261206002.png)

　　如果消费者没有成功处理消息，它就不会给 Streams 发送 XACK 命令，消息仍然会留存。此时，消费者可以在重启后，用 XPENDING 命令查看已读取、但尚未确认处理完成的消息。<br>
```lua
-- 查看 group2 中各个消费者已读取、但尚未确认的消息个数
> xpending mymq group2
1) (integer) 3
2) "1654254953808-0" -- 表示 group2 中所有消费者读取的消息最小 ID
3) "1654256271337-0" -- 表示 group2 中所有消费者读取的消息最大 ID
4) 1) 1) "consumer1"
      2) "1"
   2) 1) "consumer2"
      2) "1"
   3) 1) "consumer3"
      2) "1"

-- 查看 group2 里 consumer2 已从 mymq 消息队列中读取了哪些消息
> xpending mymq group2 - + 10 consumer2
1) 1) "1654256265584-0"
   2) "consumer2"
   3) (integer) 410700
   4) (integer) 1
```
　　可以看到，consumer2 已读取的消息的 ID 是 1654256265584-0。一旦消息 1654256265584-0 被 consumer2 处理了，consumer2 就可以使用 XACK 命令通知 Streams，然后这条消息就会被删除。<br>
```lua
> xack mymq group2 1654256265584-0
(integer) 1

-- 再使用 XPENDING 命令查看时，consumer2 已经没有已读取、但尚未确认处理的消息
> xpending mymq group2 - + 10 consumer2
(empty array)
```

## Redis 线程模型

### Redis 是单线程吗？
　　Redis 单线程指的是 接收客户端请求 -> 解析请求 -> 进行数据读写等操作 -> 发送数据给客户端 这个过程是由一个线程（主线程）来完成的，这也是我们常说 Redis 是单线程的原因。但是，Redis 程序并不是单线程的，Redis 在启动的时候，是会启动后台线程（BIO）的：<br>
　　　　Redis 在 2.6 版本，会启动 2 个后台线程，分别处理关闭文件、AOF 刷盘这两个任务<br>
　　　　Redis 在 4.0 版本之后，新增了一个新的后台线程，用来异步释放 Redis 内存，也就是 lazyfree 线程<br>
　　例如执行 unlink key / flushdb async / flushall async 等命令，会把这些删除操作交给后台线程来执行，好处是不会导致 Redis 主线程卡顿。因此，当要删除一个大 key 的时候，不要使用 del 命令删除，因为 del 是在主线程处理的，这样会导致 Redis 主线程卡顿，因此我们应该使用 unlink 命令来异步删除大 key。<br>
　　之所以 Redis 为 关闭文件、AOF 刷盘、释放内存 这些任务创建单独的线程来处理，是因为这些任务的操作都是很耗时的，如果把这些任务都放在主线程来处理，那么 Redis 主线程就很容易发生阻塞，这样就无法处理后续的请求了。<br>
　　后台线程相当于一个消费者，生产者把耗时任务丢到任务队列中，消费者（BIO）不停轮询这个队列，拿出任务就去执行对应的方法即可。<br>

![](20261206003.png)

关闭文件、AOF 刷盘、释放内存这三个任务都有各自的任务队列：<br>
　　BIO_CLOSE_FILE，关闭文件任务队列：当队列有任务后，后台线程会调用 close(fd)，将文件关闭<br>
　　BIO_AOF_FSYNC，AOF 刷盘任务队列：当 AOF 日志配置成 everysec 选项后，主线程会把 AOF 写日志操作封装成一个任务，也放到队列中。当发现队列有任务后，后台线程会调用 fsync(fd)，将 AOF 文件刷盘<br>
　　BIO_LAZY_FREE，lazy free 任务队列：当队列有任务后，后台线程会 free(obj) 释放对象 / free(dict) 删除数据库所有对象 / free(skiplist) 释放跳表对象<br>

### Redis 单线程序模式是怎样的？
　　Redis 6.0 版本之前的单线模式如下图：<br>

![](20261206004.png)

图中的蓝色部分是一个事件循环，是由主线程负责的，可以看到网络 I/O 和命令处理都是单线程。<br>
Redis 初始化的时候，会做下面这几件事情：<br>
　　首先，调用 epoll_create() 创建一个 epoll 对象和调用 socket() 创建一个服务端 socket<br>
　　接着，调用 bind() 绑定端口和调用 listen() 监听该 socket<br>
　　然后，将调用 epoll_ctl() 将 listen socket 加入到 epoll，同时注册「连接事件」处理函数<br>

初始化完后，主线程就进入到一个事件循环函数，主要会做以下事情：<br>
　　首先，先调用处理发送队列函数，看是发送队列里是否有任务，如果有发送任务，则通过 write 函数将客户端发送缓存区里的数据发送出去，如果这一轮数据没有发送完，就会注册写事件处理函数，等待 epoll_wait 发现可写后再处理。<br>
　　接着，调用 epoll_wait 函数等待事件的到来：<br>
　　　　如果是连接事件到来，则会调用连接事件处理函数，该函数会做这些事情：调用 accept 获取已连接的 socket -> 调用 epoll_ctl 将已连接的 socket 加入到 epoll -> 注册「读事件」处理函数<br>
　　　　如果是读事件到来，则会调用读事件处理函数，该函数会做这些事情：调用 read 获取客户端发送的数据 -> 解析命令 -> 处理命令 -> 将客户端对象添加到发送队列 -> 将执行结果写到发送缓存区等待发送<br>
　　　　如果是写事件到来，则会调用写事件处理函数，该函数会做这些事情：通过 write 函数将客户端发送缓存区里的数据发送出去，如果这一轮数据没有发送完，就会继续注册写事件处理函数，等待 epoll_wait 发现可写后再处理<br>

### Redis 采用单线程为什么还这么快？
Redis 采用单线程（网络 I/O 和执行命令）还这么快，有如下几个原因：<br>
　　Redis 的大部分操作都在内存中完成，并且采用了高效的数据结构，因此 Redis 瓶颈可能是机器的内存或者网络带宽，而非 CPU，既然 CPU 不是瓶颈，那么自然就采用单线程的解决方案了。<br>
　　Redis 采用单线程模型可以避免了多线程之间的竞争，省去了多线程切换带来的时间和性能上的开销，而且也不会导致死锁问题。<br>
　　Redis 采用了 I/O 多路复用机制处理大量的客户端 Socket 请求，IO 多路复用机制是指一个线程处理多个 IO 流，就是我们经常听到的 select/epoll 机制。简单来说，在 Redis 只运行单线程的情况下，该机制允许内核中，同时存在多个监听 Socket 和已连接 Socket。内核会一直监听这些 Socket 上的连接请求或数据请求。一旦有请求到达，就会交给 Redis 线程处理，这就实现了一个 Redis 线程处理多个 IO 流的效果。<br>

### Redis 6.0 之前为什么使用单线程？
单线程的程序是无法利用服务器的多核 CPU 的，那么早期 Redis 版本的主要工作（网络 I/O 和执行命令）为什么还要使用单线程呢？<br>
　　CPU 并不是制约 Redis 性能表现的瓶颈所在，更多情况下是受到内存大小和网络 I/O 的限制，所以 Redis 核心网络模型使用单线程并没有什么问题，如果你想要使用服务的多核 CPU，可以在一台服务器上启动多个节点或者采用分片集群的方式。<br>
　　使用了单线程后，可维护性高，多线程模型虽然在某些方面表现优异，但是它却引入了程序执行顺序的不确定性，带来了并发读写的一系列问题，增加了系统复杂度、同时可能存在线程切换、甚至加锁解锁、死锁造成的性能损耗。<br>

### Redis 6.0 之后为什么引入了多线程？
　　虽然 Redis 的主要工作（网络 I/O 和执行命令）一直是单线程模型，但是在 Redis 6.0 版本之后，也采用了多个 I/O 线程来处理网络请求，这是因为随着业务流量上涨、网络硬件的性能提升，Redis 的性能瓶颈有时会出现在网络 I/O 的处理上。所以为了提高网络 I/O 的并行度，Redis 6.0 对于网络 I/O 采用多线程来处理。但是对于命令的执行，Redis 仍然使用单线程来处理（不要误解 Redis 有多线程同时执行命令），既利用了多核 CPU，又不破坏原子性。Redis 官方表示，Redis 6.0 版本引入的多线程 I/O 特性对性能提升至少是一倍以上。


## Redis 持久化

### Redis 如何实现数据不丢失？
　　Redis 的读写操作都是在内存中，所以 Redis 性能才会高，但当 Redis 重启后，内存中的数据就会丢失，为了保证内存中的数据不会丢失，Redis 实现了数据持久化的机制，这个机制会把数据存储到磁盘，这样在 Redis 重启就能从磁盘中恢复原有的数据。<br>
　　Redis 共有三种数据持久化的方式：<br>
　　　　AOF 日志：每执行一条写操作命令，就把该命令以追加的方式写入到一个文件里<br>
　　　　RDB 快照：将某一时刻的内存数据，以二进制的方式写入磁盘<br>
　　　　混合持久化方式：Redis 4.0 新增的方式，集成了 AOF 和 RDB 的优点<br>

### AOF 日志是如何实现的？

### RDB 快照是如何实现的呢？

### 为什么会有混合持久化？



---

```lua
```


Redis 是单线程的，为什么它的性能还那么高
为什么 Redis 6.0 之后引入了多线程？一定比单线程快吗

Redis 的持久化机制有哪些，RDB 和 AOF 的优缺点
Redis 的过期键删除策略是怎样的？如果内存满了怎么办？
什么是缓存穿透、缓存击穿和缓存雪崩？它们有什么区别？如何解决？
如何保证缓存与数据库的双写一致性？你在项目中是如何做的？
什么是大 Key 和热 key，分别讲一下，有什么危害？如何处理
如何使用 Redis 实现一个简单的消息队列
Redis 主从复制原理
Redis 哨兵机制了解么？它解决了什么问题
Redis 集群模式是如何实现数据分片的
