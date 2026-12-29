+++
title = 'RocketMQ 核心知识'
date = 2026-12-28T10:10:00+08:00
draft = false
categories = ["MQ"]
tags = []
+++

---

## MQ概述

### 什么是消息队列？
Message Queue（消息队列），是在消息的传输过程中保存消息的容器。多用于分布式系统之间进行通信。<br>
队列：数据结构的一种，特征为 先进先出 。<br>

![](20261228001.png)

### 消息队列的优势
　　1、应用解耦：提高系统容错性和可维护性<br>
　　2、异步提速：提升用户体验和系统吞吐量<br>
　　3、削峰填谷：提高系统稳定性<br>

#### 应用解耦

![](20261228002.png)

　　解耦：把绑在一起的系统拆开。<br>
　　在没有 MQ 的时候，假设我们做个电商系统，用户付完款后，系统要干好几件事：触发发货、发优惠券、加积分、还要发短信通知。如果订单系统直接用 RPC 调用去挨个通知这些子系统，那代码就高度耦合在了一起。万一有一天不需要发短信了，或者新加了一个自动发货服务，订单系统的研发就得整天去改代码重新发版；更别提如果哪天「发积分服务」挂了报错，甚至会连累整个订单支付流程跟着失败。<br>
　　引入 MQ 后，整个逻辑就变了。订单系统付完款，它只需要对着 MQ 丢一句话（发一条消息）：「用户A支付成功了」，后面的非核心流程就可以交给各个消费者处理了。后续不管有几个子系统关心这件事，它们自己去订阅 MQ 就好了，哪怕以后新加再多依赖服务，订单系统通常不需要逐个增加远程调用。不过，事件的字段和含义仍然要与下游约定好，消息发送也要有可靠性保障。这样就降低了系统之间的直接依赖，下游暂时故障也不会马上拖住主流程。<br>

#### 异步提速

![](20261228003.png)

　　紧接上面的例子，如果要串行调用发短信、加积分等等这么多非核心流程，哪怕每个接口只用 200 毫秒，多个接口加起来，就会拉长用户在页面等待的时间，疯狂转圈圈，体验极差。<br>
　　有了 MQ，主流程其实只需要把状态改掉，然后往 MQ 里抛一条消息（具体耗时取决于网络和消息确认配置），立刻就可以给前端响应 恭喜你支付成功 了。像发短信、加积分这种「不是非得在这零点几秒内完成」的操作，完全可以让系统在后台顺着 MQ 慢慢执行，这样前台接口的响应时间就大幅缩短了。<br>

#### 削峰填谷

![](20261228004.png)

![](20261228005.png)

　　使用了 MQ 之后，限制消费消息的速度为 1000，这样一来，高峰期产生的数据势必会被积压在 MQ 中，高峰就被 削 掉了，但是因为消息积压，在高峰期过后的一段时间内，消费消息的速度还是会维持在 1000，直到消费完积压的消息，这就叫做 填谷 。使用 MQ 后，可以提高系统稳定性。<br>

　　假设通过压测，知道底层数据库每秒能够处理一两千个这类请求。但是一旦搞促销、秒杀，瞬间如果有两万个请求涌进来，如果直接打到数据库上，数据库就可能被压垮，出现响应变慢、超时甚至不可用。这个时候，MQ 就扮演了一个极其关键的 蓄水池 或者 排队区 的作用。<br>
　　这两万个瞬时狂暴请求过来，统一先扔进 MQ 里暂存着。然后后端的订单处理程序，根据自己数据库真实的抗压能力，平稳地、以一秒钟一两千个的速度，慢慢从 MQ 里往外拉任务来消化。这就像游乐场门口的蛇形排队通道，把瞬间爆发的流量洪峰（削峰），分散到了后续慢慢处理（填谷）。这样把短时间的流量峰值分散到后续处理。不过，MQ 只能缓冲短时高峰，如果流量长期高于消费能力，消息仍然会持续积压，还需要限流、扩容和容量保护。<br>

### 消息队列的劣势
　　1、系统可用性降低<br>
　　2、系统复杂度提高<br>
　　3、一致性问题<br>

#### 系统可用性降低
　　系统引入的外部依赖越多，系统稳定性越差。<br>
　　一旦 MQ 宕机，就会对业务造成影响。如何保证 MQ 的高可用？<br>

#### 系统复杂度提高
　　MQ 的加入大大增加了系统的复杂度，以前系统间是同步的远程调用，现在是通过 MQ 进行异步调用。<br>
　　如何保证消息没有被重复消费？怎么处理消息丢失情况？那么保证消息传递的顺序性？<br>

#### 一致性问题
　　A 系统处理完业务，通过 MQ 给 B、C、D 三个系统发消息数据，如果 B 系统、C 系统处理成功，D 系统处理失败。如何保证消息数据处理的一致性？<br>

### 消息队列怎么选型？
RabbitMQ：<br>
　　erlang 语言实现，万级数据吞吐量，处理速度 us 级，主从架构<br>

RocketMQ：<br>
　　java 语言实现，十万级数据吞吐量，处理速度 ms 级，分布式架构，功能强大，扩展性强<br>

kafka：<br>
　　scala 语言实现，十万级数据吞吐量，处理速度 ms 级，分布式架构，功能较少，应用于大数据较多<br>

|   维度   | RabbitMQ                                         | RocketMQ                                         | Kafka                                  |
| :------: | :----------------------------------------------- | :----------------------------------------------- | :------------------------------------- |
| 核心模型 | Exchange 把消息路由到 Queue                      | Topic 下划分消息队列，支持多种业务消息           | Topic 下划分 Partition，按日志追加存储 |
| 比较擅长 | 灵活路由、任务分发                               | 订单、支付等业务事件，事务消息、延迟消息         | 日志采集、行为数据、流式处理           |
|  顺序性  | 队列有入队顺序，处理顺序还要控制消费者并发和重投 | 按队列或消息组保证局部顺序，取决于版本和消费方式 | 分区内有序，跨分区不保证               |
| 重试方式 | 通过 nack、重投、死信等机制组合设计              | 提供消费重试和死信机制                           | 通常由应用或消费框架设计重试流程       |
| 消息回溯 | 普通队列确认后消息会被删除；Streams 是另一种模型 | 保留期内可以重置消费进度                         | 保留期内可以按 offset 重新消费         |
| 选型重点 | 路由规则、队列类型、可靠投递                     | 业务特性、客户端版本、部署模式                   | 分区规划、吞吐、保留时间、流处理生态   |


---

## RocketMQ

### 工作原理

　　有一个生产者集群，进行发消息；中间部分叫做经纪人Broker（部署着 RocketMQ 的机器叫做 Broker），那么，Broker 它是高可用的，RocketMQ 是高可用的，所以说一定是部署成集群。<br>
　　消息的一个生产者发消息到 RocketMQ 当中，然后 RocketMQ 还能返回一个接收结果，这样，就把消息发到了 RocketMQ 当中，然后，该有一个消费者来消费（接收）这个消息，消费者会来拉取消息。<br>

消息到达了一个Rocket MQ上了之后，消费者怎么就知道这个消息对列当中就有了消息的呢？<br>
　　有两种模式：<br>
　　1、拉取模式：消费者这里起一个线程之类的，每隔一秒钟问一下MQ里有没有消息，有的话赶紧给我吧。拉取模式很不好，很占用消费者的资源。<br>
　　2、推送模式：消费者和 RocketMQ 建立一个长连接，一旦 RocketMQ 这个队列里有了消息，并且有个某一个消费者监听着某一个队列，那么 RocketMQ 会把这个消息，去推送给消息的消费者。推送模式最常用。<br>

　　生产者这里不是部署一台，部署的是集群，RocketMQ 当然也不是部署一个，部署的是集群，包括消费者这里也是部署多个。<br>

RocketMQ 集群之间怎么互相知道整体有几台机器？<br>
　　因此有一个额外的东西叫做命名服务器集群（NameServer Cluster），它就是专门来存储一些元数据信息，存储 Broker IPs（MQ 机器的IP），只存储一些关键信息，具体的消息存在 Broker 上。<br>

![](20261228006.png)

　　生产者想往 Broker 里发消息，但不知道往哪个 Broker 里发，所以生产者首先给的命名服务器集群先发一个消息，说我想要发消息了，你告我 Broker 的一些信息吧，我应该往哪发呀。<br>
　　接着命名服务器，会选一个恰当的、适当的某一台 Broker 的地址给到生产者，然后生产者才往这个 Broker IP 发数据。<br>
　　那么消费者应该监听哪一个 IP 呢，同理，消费者一启动首先问命名服务器集群，命名服务器你告我一下 Broker 的这个地址吧，我监听那个队列的 Broker 到底在哪呀。<br>
　　接着命名服务器就会把这个地址给到消费者，此时消费者才真正去和某一台具体的 Broker 建立长连接。<br>

　　命名服务器能够管到生产者集群、消费者集群以及 Broker ，这些角色一启动就会把自己注册到命名服务器上边。注册之后，比如生产者集群的某一个机器挂了，或者消费者集群的某一个机器挂了，或者服务器集群的某一台机器挂了，那么命名服务器，怎么知道它挂了没有呢？因此要发送心跳，无论是生产者、消费者还是 Broker 一旦启动并且把自己注册到命名服务器上了，之后通过一个心跳（每隔 30s 或 1min 发一个请求告诉命名服务器，我还活着呢，我是一个生产者 / 消费者 / Broker），来维持住整体的一个IP。<br>
　　当某一个机器挂了，比如生产者某台机器挂了，一旦挂掉就发不了心跳了，命名服务器就会把这一台生产者的 IP 踢掉，后续运维人员检测到这个生产者挂了，会赶紧提起来，提起来之后，继续注册到命名服务器上。<br>

![](20261228007.png)

　　生产者往 RocketMQ 中发消息的时候，这个消息是一个实体类，因为 Java 是面向对象，所以肯定发的是一个对象就叫 message。<br>
　　在一个大型的系统当中肯定有各种各类型的消息，比如下单消息、物流消息、减库存消息，都不一样。因此可以把每个消息，分门别类，给它起一个主题叫做 topic，比如起一个主题叫做 order，显然是订单消息，这样就区分开了不同类型的消息。<br>
　　如果同一个主题下，还想要继续细分，那还可以给它再细分一个二级的标题叫做 tag，同样是 order 主题的消息，有个 tag 就可以把普通用户下单和VIP用户下单给区分开。<br>
　　也就是说 RocketMQ 的消息当中有一个分类，一级分类叫做主题 topic，topic主题下还有二级分类，那就是标题 tag。<br>

　　比如生产者想发一个消息，那这个消息到底是往 Broker1 上发呢，还是往 Broker2 上发呢，这时候命名服务器就起作用了。<br>
　　某一个 topic 的消息可以存放在多台机器上，假设 topic A 的消息分成两部分，一部分在 Broker1 上，一部分在 Broker2 上，这是由命名服务器规定的，命名服务器指定好 Broker1 存 topic A 和 topic B的消息，Broker2 存 topic A 的另一部分消息和 topic C的消息。<br>
　　此时生产者想发一个 topic A 的消息，先向命名服务器寻求 Broker IP，命名服务器一看，现在 topic A 在 Broker1 和 Broker2 上都存着，并且 Broker1 的 topic A 比较空闲，因此让生产者往 Broker1 上边发，命名服务器就把 Broker1 的地址给到了生产者，生产者就会直接连到 Broker1 上，把消息存到 topicA 下面。<br>

　　总结：RocketMQ 为两部分，分别是 命名服务器集群 和 消息服务器集群。<br>


### 生产者和消费者

#### 简单生产者和消费者的编写

简单生产者
```Java
public class Producer {
    public static void main(String[] args) throws Exception {
        // 1. 谁来发？
        // 创建生产者，指定生产者组 group1
        DefaultMQProducer producer = new DefaultMQProducer("group1");

        // 2. 发给谁？
        // 指定 NameServer 地址
        producer.setNamesrvAddr("localhost:9876");
        // 启动生产者
        producer.start();

        // 3. 怎么发？
        // 4. 发什么？
        String msg = "hello world";
        Message message = new Message("topic1", "tag1", msg.getBytes());
        SendResult sendResult = producer.send(message);

        // 5. 发的结果是什么？
        System.out.println(sendResult);

        // 6. 关闭生产者，释放资源
        producer.shutdown();
    }
}
```

简单消费者
```Java
public class Consumer {
    public static void main(String[] args) throws Exception {
        // 1. 谁来收？
        // 创建消费者（推送模式），指定消费者组
        DefaultMQPushConsumer consumer = new DefaultMQPushConsumer("group1");

        // 2. 从哪里收消息？
        // 指定 NameServer 地址
        consumer.setNamesrvAddr("localhost:9876");

        // 3. 监听哪个消息队列？
        // 订阅 topic1，* 表示订阅该 Topic 下所有 Tag
        consumer.subscribe("topic1", "*");

        // 4. 处理业务流程，注册消息监听器
        consumer.registerMessageListener(new MessageListenerConcurrently() {
            @Override
            public ConsumeConcurrentlyStatus consumeMessage(List<MessageExt> msgs, ConsumeConcurrentlyContext context) {

                // 遍历本次拉取到的消息
                for (MessageExt msg : msgs) {
                    System.out.println(msg);
                    byte[] body = msg.getBody();
                    System.out.println(new String(body));
                }

                // 消费成功，RocketMQ 会提交消费进度
                return ConsumeConcurrentlyStatus.CONSUME_SUCCESS;
            }
        });

        // 启动消费者
        consumer.start();
        // 注意：这里不要调用 consumer.shutdown()
        // 否则消费者启动后立刻关闭，无法持续接收消息
    }
}
```

#### 单生产者多消费者（OneToMany）

![CLUSTERING（负载均衡模式）](20261229001.png)

![BROADCASTING（广播模式）](20261229002.png)

![Consumer1、2、3 都存在的情况？](20261229003.png)

```Java
// 如何让 同组的 Consumer1、Consumer2 都要都收到全部的 10 条消息呢？
// 只需要把负载均衡模式改为广播模式。

// 消息的消费模式，默认使用的是 CLUSTERING（负载均衡模式）
consumer.setMessageModel(MessageModel.CLUSTERING);
// 设置为 BROADCASTING（广播模式）
consumer.setMessageModel(MessageModel.BROADCASTING);
```

#### 多生产者多消费者（ManyToMany）

### 消息类别

#### 同步消息

```Java
// 发送结束后立马得到并且打印输出
SendResult sendResult = producer.send(message);

System.out.println(sendResult);
```  

特征：即时性较强，重要的消息，且必须有回执的消息，例如短信，通知（转账成功）<br>

![同步消息](20261229004.png)

#### 异步消息

```Java
// 发送结束后先执行业务，之后才得到结果
producer.send(msg, new SendCallback() {
    // 表示成功返回结果
    @Override
    public void onSuccess(SendResult sendResult) {
        System.out.println(sendResult);
    }

    // 表示发送消息失败
    @Override
    public void onException(Throwable throwable) {
        System.out.println(throwable);
    }
});

System.out.println("消息发完了，做业务逻辑去了！");
``` 

特征：即时性较弱，但需要有回执的消息，例如订单中的某些信息<br>

![异步消息](20261229005.png)

#### 单向消息

```Java
// 单向消息，返回值是 void
producer.sendOneway(message);
``` 

特征：不需要有回执的消息，例如日志类消息<br>

![单向消息](20261229006.png)

#### 延时消息

```Java
// 设置当前消息的延时效果：延迟 30s
msg.setDelayTimeLevel(4);
SendResult result = producer.send(msg);
System.out.println("返回结果：" + result);

// 目前支持的消息时间
private String messageDelayLevel =
    "1s 5s 10s 30s 1m 2m 3m 4m 5m 6m 7m 8m 9m 10m 20m 30m 1h 2h";
``` 

特征：消息发送时并不直接发送到消息服务器，而是根据设定的等待时间到达，起到延时到达的缓冲作用<br>

![延时消息](20261229007.png)


#### 批量消息

```Java
List<Message> msgList = new ArrayList<Message>();

Message msg1 = new Message("topic1", ("hello rocketmq1").getBytes("UTF-8"));
Message msg2 = new Message("topic1", ("hello rocketmq2").getBytes("UTF-8"));
Message msg3 = new Message("topic1", ("hello rocketmq3").getBytes("UTF-8"));

msgList.add(msg1);
msgList.add(msg2);
msgList.add(msg3);

SendResult result = producer.send(msgList);
```

特征：一次发送多条消息，节约网络开销<br>

![批量消息](20261229008.png)

注意点：<br>
　　1、这些批量消息应该有相同的 topic<br>
　　2、相同的 waitStoreMsgOK<br>
　　3、不能是延时消息<br>
　　4、消息内容总长度不超过 4M<br>

消息内容总长度包含如下：<br>
　　topic（字符串字节数）<br>
　　body（字节数组长度）<br>
　　消息追加的属性（key 与 value 对应字符串字节数）<br>
　　日志（固定 20 字节）<br>

### 消息过滤

#### 按照 tag 过滤

生产者
```Java
Message message = new Message("topic1", "tag2", msg.getBytes("UTF-8"));
```

消费者
```Java
// 接收消息的时候，除了制定topic，还可以指定接收的tag，* 代表任意tag
consumer.subscribe("topic1", "tag1 || tag2");
```

#### 按照 SQL 过滤

生产者
```Java
Message message = new Message("topic2", "vip", msg.getBytes("UTF-8"));
// 消息追加属性
message.putUserProperty("name", "Jack");
message.putUserProperty("age", "22");
```

消费者
```Java
// 使用消息选择器来过滤对应的属性，语法格式为类SQL语法
consumer.subscribe("topic2", MessageSelector.bySql("age >= 18"));
```

注意：SQL 过滤需要依赖服务器的功能支持，在 broker.conf 配置文件中添加对应的功能项，并开启对应功能，之后再重启 Broker<br>
```lua
enablePropertyFilter = true
```








