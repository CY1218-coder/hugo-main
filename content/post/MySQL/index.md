+++
title = 'MySQL'
date = 2026-11-14T21:32:35+08:00
draft = false
categories = ["MySQL"]
tags = []
+++

---

## 基础篇

### 增删改查的语法
增：
<br>
　　给指定字段添加数据<br>
　　insert into 表名 (字段名1, 字段名2, ...)<br>
　　values (值1, 值2, ...);<br>
<br>
　　给指定字段批量添加数据<br>
　　insert into 表名 (字段名1, 字段名2, ...)<br>
　　values (值1, 值2, ...), (值1, 值2, ...), (值1, 值2, ...);<br>
<br>
　　给全部字段添加数据<br>
　　insert into 表名<br>
　　values (值1, 值2, ...);<br>
<br>
　　给全部字段批量添加数据<br>
　　insert into 表名<br>
　　values (值1, 值2, ...), (值1, 值2, ...), (值1, 值2, ...);<br>

删：
<br>
　　delete from 表名<br>
　　where 条件

改：
<br>
　　update 表名<br>
　　set 字段名1=值1, 字段名2=值2, ....<br>
　　where 条件

查：
<br>
　　select<br>
　　　　字段列表<br>
　　from<br>
　　　　表名列表<br>
　　where<br>
　　　　条件列表<br>
　　group by<br>
　　　　分组字段列表<br>
　　having<br>
　　　　分组后条件列表<br>
　　order by<br>
　　　　排序字段列表<br>
　　limit<br>
　　　　分页参数

### 执行一条 SQL select语句，期间发生了什么？
1.　连接器：建立连接，管理连接、校验用户身份；<br>
2.　查询缓存：查询语句如果命中查询缓存则直接返回，否则继续往下执行。MySQL 8.0 已删除该模块；<br>
3.　解析 SQL，通过解析器对 SQL 查询语句进行词法分析、语法分析，然后构建语法树，方便后续模块读取表名、字段、语句类型；<br>
4.　执行 SQL：执行 SQL 共有三个阶段：<br>
　　预处理阶段：检查表或字段是否存在；将 select * 中的 * 符号扩展为表上的所有列；<br>
　　优化阶段：基于查询成本的考虑， 选择查询成本最小的执行计划；<br>
　　执行阶段：根据执行计划执行 SQL 查询语句，从存储引擎读取记录，返回给客户端。
![执行一条 SQL select语句，期间发生了什么？](20261114001.png)

### 执行一条 SQL update语句，期间发生了什么？
略

### MySQL中一行记录是如何存储的？
我们每创建一个 database（数据库）都会在 /var/lib/mysql/ 目录里面创建一个以 database 为名的目录，然后保存表结构和表数据的文件都会存放在这个目录里。<br>
然后，我们进入 /var/lib/mysql/my_test 目录，可以看到共有三个文件：db.opt　t_xxx.frm　t_xxx.ibd<br>
db.opt：用来存储当前数据库的默认字符集和字符校验规则<br>
t_xxx.frm：用来保存表结构<br>
t_xxx.ibd：用来保存表数据<br>
<br>
表空间由段（segment）、区（extent）、页（page）、行（row）组成，InnoDB存储引擎的逻辑存储结构大致如下图：<br>
![InnoDB存储引擎的逻辑存储结构](20261114002.png)
<br>
行格式（row_format），就是一条记录的存储结构。<br>
InnoDB 提供了 4 种行格式，分别是　Redundant　Compact　Dynamic　Compressed　行格式。<br>
接下来先重点介绍 Compact 行格式：
![InnoDB存储引擎的逻辑存储结构](20261114003.png)


---

## 索引篇


---