// Từ gần nghĩa và trái nghĩa, hiện ở thẻ từ. Mỗi dòng trong SYNG là một nhóm gần nghĩa: các từ trong nhóm trỏ lẫn nhau.
// Mỗi dòng trong ANTG là "trái ~ phải": từ bên trái trái nghĩa với từ bên phải. Mỗi từ hiện tối đa 3, lấy theo thứ tự dòng, nên dòng sát nghĩa đặt trước.
// Từ không có trong bài học thì ghi pinyin và nghĩa ở SYNX. Không có từ thật sự gần nghĩa hay trái nghĩa thì bỏ trống.
const SYNG=`你 您
好 不错 棒
谢谢 感谢
不客气 不用谢
没关系 没事
再见 拜拜
叫 叫作
我们 咱们
认识 认得 熟悉
很 非常 挺
非常 十分 极
高兴 开心 快乐
愉快 快乐 开心
对不起 抱歉 不好意思
道歉 对不起
懂 懂得 明白
理解 明白 了解
了解 知道 熟悉
请 邀请
邀请 约
请客 招待
再 又 再次
重新 再次
说话 讲话
说 讲 谈
聊 聊天 谈
聊天 聊天儿 谈话
次 遍 趟
二 两
两 俩
号码 号
号 日
日 天
多少 几
多 许多 好多
许多 好多 大量
年龄 岁数
家 家庭
爸爸 父亲
妈妈 母亲
父母 家长
和 跟 与
没 没有
没有 无
做 干 办
弄 做 搞
工作 上班 职业
干活儿 打工 工作
办公 工作 上班
办事 办
办理 办
公司 单位
老师 教师
医生 大夫
现在 目前
小时 钟头
星期 周 礼拜
月 月份
早上 早晨 上午
晚上 夜晚 夜
睡觉 睡
想 要
要 需要
喜欢 爱 喜爱
米饭 饭
饭馆 饭店 餐厅
饭店 酒店
食堂 餐厅
酒店 宾馆 旅馆
这 这个 此
那 那个
这里 这儿
那里 那儿
哪里 哪儿
这样 这么
那样 那么
哪 哪个
好吃 美味
真 实在 确实
确实 的确 实在
真正 真
买 购买
一些 一点儿 有些
有的 有些
些 一些
公斤 千克
块 元
都 全都 全
洗手间 卫生间 厕所
问 打听
商店 店 商场
前面 前方 前
后面 后
里 里面 内
外 外面 外边
坐 乘 乘坐
怎么 怎样 如何
怎么样 如何 怎样
开 打开
走 走路 离开
左边 左
右边 右
旁边 身边 边
附近 周围 旁边
从 自
到 到达
公共汽车 公交车 大巴
路 道路 马路
街 街道 马路
可以 能 行
会 能 可以
能够 能 可以
房间 屋子 室
房子 屋子
天气 气候
冷 寒冷 凉
看 观看 瞧
看见 见
听 收听
听见 听到
唱歌 唱 演唱
觉得 认为 感到
认为 以为 觉得
感觉 感到 感受
运动 锻炼 健身
体育 运动
每 各 各个
跑步 跑
游泳 游
时间 时候
时候 时
忙 忙碌
一起 一块儿 共同
玩 游玩
旅游 旅行 度假
找 查找 寻找
等 等待
给 送
送 寄
汉语 中文 普通话
学习 学
读 念 阅读
写 记
字 文字 汉字
衣服 服装
红 红色
白 白色
黑 黑色
绿 绿色
漂亮 美丽 好看
美 漂亮 美丽
东西 物品
生病 病 不舒服
累 疲劳 辛苦
休息 放松
事情 事
还 仍然 仍
完 结束
结束 完 停止
大家 各位
先生 男士
小姐 女士
女士 小姐
帮助 帮 帮忙
告诉 通知
为 替 为了
因为 由于
所以 因此 于是
回 回去 回来
虽然 尽管
但是 可是 不过
但 但是 可是
然而 但是 可是
却 但是 但
而 而且 但
希望 盼望 期待
比 相比
快 快速 迅速
第一 首先
已经 已
正在 正 在
孩子 小孩儿 儿童
儿童 小朋友 小孩儿
小朋友 孩子
男孩儿 小伙子
女孩儿 姑娘
女生 姑娘
丈夫 老公 先生
妻子 老婆
爱人 丈夫
爱人 妻子
进 进入 入
教室 课堂
课 课程
考试 考
题 试题 问题
难题 问题
错 错误
对 正确
别 不要
让 叫 使
向 往
准备 打算
打算 计划
计划 打算 安排
可能 也许 大概
恐怕 可能 也许
回答 答 回复
回信 回复
一直 始终 不断
总是 老是 总
作业 功课
着急 急
小心 当心 注意
搬 抬
抬 举
坏 破
打扫 扫 收拾
收拾 整理
或者 或 还是
是否 能否
一会儿 一下
地方 地点 位置
选择 选 挑
新鲜 鲜
其他 别的 另外
另外 另 此外
放 摆
一共 共 总共
用 使用 利用
以 用
用来 用于
特别 尤其 非常
一样 相同 同样
旧 老
个子 身高
像 好像
好像 似乎 看来
照顾 关心
关心 关注
认真 仔细
仔细 细心
变化 改变 变
改 修改 改变
以前 从前 过去
之前 以前
以后 之后 今后
将来 未来 今后
好久 半天
照片 图片
照相机 相机
照相 拍照 拍
照 拍 照相
拿 取 带
中间 中 之间
画 图
图 图片
疼 痛
头痛 头疼
检查 查
查看 检查 查
请假 休假
应该 该 应当
口 嘴
习惯 适应
比赛 大赛
经常 常常 往往
常 常常 经常
提高 改善
加强 提高
生气 气
难过 伤心 难受
害怕 怕
担心 着急
放心 安心
舒服 舒适
最近 近来
必须 一定
一定 肯定 必须
比较 挺
爱好 兴趣
经过 通过 路过
城市 市 城
农村 村
行李箱 箱子
行李 行李箱
箱子 盒子
司机 师傅
忘记 忘
记得 记
遇到 遇见 碰见
突然 忽然
然后 接着 后来
继续 接着
马上 立刻 赶快
赶紧 赶快 马上
词典 字典
半 一半
换 交换
决定 定
如果 要是 的话
花 鲜花
班 班级
教 教学
教育 教
成绩 分数
水平 能力
努力 用功 加油
难 困难
容易 简单
练习 练
句子 句
笔记本 本子
包 背包 袋子
书包 背包
课本 书
清楚 明白
留学 出国
国家 国
世界 全球
愿意 想
完成 做完
重要 关键
关键 重点 重要
主要 重要
终于 最终 最后
最后 最终
其实 实际上
几乎 差点儿 差不多
差不多 大概 左右
参加 加入
停止 停 暂停
电子邮件 邮件
信 邮件
邮件 电子邮件 信
发 发送 寄
寄 发 发送
新闻 消息
消息 信息 新闻
短信 信息
关于 有关 对于
只 仅 仅仅
光 只
解决 处理
办法 方法 方式
做法 方法 办法
法 方法 办法
自己 本人
同意 答应 赞成
接受 答应 同意
支持 赞成 同意
相信 信任
根据 按照
当然 自然
见面 见
声音 声
一般 普通 平常
平时 平常 日常
正常 平常
不但 不仅 不光
而且 并且 并
此外 而且
除了 以外
刮 吹
节日 节
过年 过节
新年 春节
有名 著名 出名
客人 顾客
顾客 客户
奇怪 怪
刚才 刚刚 刚
才 刚 刚刚
更 更加 越
经验 经历
优点 好处
坏处 缺点
自信 信心
诚实 老实
表格 表
正确 准确 准
工资 收入 薪水
规定 要求
至少 起码
熟 熟悉
打招呼 问好
堵车 塞车
准时 按时
及时 按时
原因 理由
解释 说明
推迟 延期
左右 大约 前后
大约 大概 左右
估计 猜 大概
材料 资料 文件
讨论 商量
商量 讨论 交流
交流 沟通
意见 看法 建议
看法 想法 意见
说法 看法
主意 想法 办法
考虑 想
不管 不论 无论
尊重 尊敬
任务 工作
完全 全部
不得不 只好 只能
数量 量
价格 价钱
降低 减少 下降
减少 减 降低
下降 降 降低
减轻 减少
增加 加 增长
表扬 称赞
积极 主动
效果 结果 作用
购物 购买 买
打折 降价
合适 适合
适合 符合 合适
售货员 店员
付款 付 支付
支付 付款 付
结账 付款 付
费用 费
网站 网页
互联网 网络
商品 货
节约 省
剩 留
值得 值
得到 获得 取得
获得 取得 获取
收到 得到
受到 受
普遍 常见
尝 品尝
味道 味
首先 先
稍微 有点儿 稍
有点儿 有一点儿 稍微
小吃 零食 美食
食物 食品
聚会 晚会 聚餐
聚 聚会
随便 随意
正好 刚好
礼拜天 星期天 星期日
联系 联络
租 出租
安全 平安
窗户 窗
修理 修
掉 落
丢 掉 扔
粗心 马虎
原来 本来
凉快 凉
暖和 温暖
温度 气温
景色 风景 美景
景点 景区
参观 游览
大使馆 使馆
申请 报名
报名 报考 申请
允许 同意
严格 严
高速公路 高速
排队 排
到底 究竟
麻烦 打扰
森林 树林
海洋 海
江 河
自然 大自然
坚持 继续
力气 力量
赢 打败
赢得 获得 赢
激动 兴奋
厉害 棒 强
精彩 棒
祝贺 庆祝 恭喜
祝 祝贺
心情 情绪
无聊 没意思
性格 脾气
有趣 有意思 好玩儿
幽默 好笑 有趣
礼貌 客气
友好 热情
烦恼 烦
互相 相互
幸福 快乐
吃惊 惊讶
骄傲 得意
讨厌 烦 恨
感动 感人
可惜 遗憾
优秀 出色 棒
永远 一直
友谊 友情
许多 大量
当 作为
生活 日子
人生 一生
尤其 特别
举行 举办
丰富 多样
发生 出现 产生
否则 不然
留 留下 待
住 待
情况 状况
行 可以 好
合格 及格
作家 作者
例如 比如
区别 差别
目的 目标
引起 造成
其中 之中
底下 下面 下
发展 进步
技术 科技
科学 科技
全部 所有 一切
整个 全部 全
困难 难
同情 可怜
缺少 缺
表演 演出 演
偶尔 有时 有时候
甚至 连
竟然 居然
管理 管
负责 管
提 提出 提到
理想 梦想
成为 变成
即使 就算
你好 您好
晚 迟
姓名 名字
家人 亲人
亲戚 亲人
早饭 早餐
午饭 午餐
晚饭 晚餐
面 面条儿
出门 外出 出行
快要 将要 将
上面 上
下面 下
小时候 童年
青年 小伙子
不用 不必
路口 十字路口
假期 假日 节假日
放假 休假
外套 大衣
面前 眼前
心里 内心 心
老家 家乡
证件 证
工厂 厂
部门 部
预订 订
旅客 乘客 游客
球队 队
组 小组
卫生 干净
答应 同意
意思 含义
影响 作用
特点 特征
责任 义务
顺序 次序
当时 那时
到处 处处
病人 患者
表示 表达
牌子 品牌
牌 牌子
生意 买卖
保证 确保
其次 第二
骗 欺骗
为什么 怎么
春 春天
夏 夏天
秋 秋天
冬 冬天
季节 季
机票 飞机票
有着 有
词 词语 生词
上衣 外衣
喊 叫
花园 公园
汽车 车
电话 手机`;
const ANTG=`好 ~ 坏 差
多 ~ 少
大 ~ 小
高 ~ 低 矮
长 ~ 短
快 ~ 慢
远 ~ 近
冷 ~ 热 暖和
凉 ~ 热
热 ~ 冷 凉
新 ~ 旧 老
老 ~ 年轻 新
早 ~ 晚 迟
贵 ~ 便宜
胖 ~ 瘦
厚 ~ 薄
深 ~ 浅
粗 ~ 细
重 ~ 轻
强 ~ 弱
满 ~ 空
亮 ~ 暗
熟 ~ 陌生
熟悉 ~ 陌生
难 ~ 容易 简单
困难 ~ 容易
简单 ~ 复杂 难
对 ~ 错
正确 ~ 错误
准确 ~ 错误
真 ~ 假
忙 ~ 闲
饿 ~ 饱
干净 ~ 脏
乱 ~ 整齐
漂亮 ~ 难看 丑
美丽 ~ 丑 难看
好看 ~ 难看
美 ~ 丑
帅 ~ 丑
好听 ~ 难听
好吃 ~ 难吃
香 ~ 臭
甜 ~ 苦 酸
咸 ~ 淡
白 ~ 黑
白色 ~ 黑色
有 ~ 没有 无
没 ~ 有
来 ~ 去
去 ~ 回
进 ~ 出
入 ~ 出
进来 ~ 出去
进去 ~ 出来
上来 ~ 下来
上去 ~ 下去
回来 ~ 出去
外出 ~ 回来
出国 ~ 回国
国际 ~ 国内
外国 ~ 国内
外语 ~ 母语
外地 ~ 本地
上 ~ 下
上面 ~ 下面
前 ~ 后
前面 ~ 后面
前方 ~ 后面
左 ~ 右
左边 ~ 右边
里 ~ 外
内 ~ 外
里面 ~ 外面 外边
东 ~ 西
南 ~ 北
南方 ~ 北方
东方 ~ 西方
东部 ~ 西部
南部 ~ 北部
这 ~ 那
这个 ~ 那个
这里 ~ 那里
这儿 ~ 那儿
这些 ~ 那些
这边 ~ 那边
这样 ~ 那样
这么 ~ 那么
从 ~ 到
买 ~ 卖
问 ~ 答 回答
问题 ~ 答案
借 ~ 归还
学 ~ 教
开 ~ 关
打开 ~ 关上
开机 ~ 关机
坐 ~ 站
躺 ~ 站
推 ~ 拉
穿 ~ 脱
戴 ~ 脱
哭 ~ 笑
走 ~ 留 停
收 ~ 发 送
收到 ~ 发出
接 ~ 送
寄 ~ 收
存 ~ 取
加 ~ 减
增加 ~ 减少 降低
增长 ~ 下降 减少
提高 ~ 降低 下降
上升 ~ 下降
降 ~ 升
起床 ~ 睡觉
醒 ~ 睡
困 ~ 醒
白天 ~ 夜晚 晚上
早上 ~ 晚上
早晨 ~ 夜晚
上午 ~ 下午
上班 ~ 下班
上课 ~ 下课
上学 ~ 放学
开学 ~ 放假
期中 ~ 期末
入学 ~ 毕业
开始 ~ 结束
继续 ~ 停止 暂停
第一 ~ 最后
首先 ~ 最后
先 ~ 后
以前 ~ 以后
之前 ~ 之后
过去 ~ 现在 将来
现在 ~ 过去 将来
目前 ~ 过去
从前 ~ 今后
前天 ~ 后天
前年 ~ 后年
去年 ~ 明年
昨天 ~ 明天
年底 ~ 年初
男 ~ 女
男人 ~ 女人
男生 ~ 女生
男孩儿 ~ 女孩儿
男士 ~ 女士
男性 ~ 女性
男朋友 ~ 女朋友
丈夫 ~ 妻子
先生 ~ 小姐 女士
大人 ~ 孩子 小孩儿
老人 ~ 青年
老年 ~ 少年
朋友 ~ 敌人
客人 ~ 主人
一起 ~ 单独
共同 ~ 单独
喜欢 ~ 讨厌
喜爱 ~ 讨厌
爱 ~ 恨
可爱 ~ 讨厌
高兴 ~ 难过 生气 伤心
开心 ~ 难过 伤心
快乐 ~ 难过 痛苦 烦恼
愉快 ~ 难过
幸福 ~ 痛苦
着急 ~ 冷静 放心
急 ~ 冷静
担心 ~ 放心
害怕 ~ 勇敢
勇敢 ~ 胆小
激动 ~ 冷静
兴奋 ~ 冷静
紧张 ~ 放松 轻松
轻松 ~ 辛苦 累
辛苦 ~ 轻松
累 ~ 轻松
舒服 ~ 难受
生病 ~ 健康
健康 ~ 生病
满意 ~ 不满 失望
希望 ~ 失望
自信 ~ 自卑
骄傲 ~ 谦虚
认真 ~ 马虎 粗心
仔细 ~ 马虎 粗心
小心 ~ 粗心
细心 ~ 粗心
聪明 ~ 笨
努力 ~ 懒
懒 ~ 勤快
热情 ~ 冷淡
活泼 ~ 安静
害羞 ~ 大方
耐心 ~ 着急 急
积极 ~ 消极
安静 ~ 热闹 吵
热闹 ~ 安静
方便 ~ 麻烦 不便
安全 ~ 危险
正常 ~ 奇怪
有意思 ~ 没意思 无聊
有趣 ~ 无聊
精彩 ~ 无聊
好玩儿 ~ 无聊
清楚 ~ 模糊
明白 ~ 糊涂
详细 ~ 简单
丰富 ~ 单调
流行 ~ 过时
有效 ~ 无效
有用 ~ 没用
优点 ~ 缺点
好处 ~ 坏处
特别 ~ 一般 普通
一样 ~ 不同
相同 ~ 不同 相反
同样 ~ 不同
普遍 ~ 少见
常见 ~ 少见
经常 ~ 偶尔
常常 ~ 偶尔
总是 ~ 偶尔
永远 ~ 暂时
必须 ~ 不必 不用
主要 ~ 次要
直接 ~ 间接
肯定 ~ 否定
肯定 ~ 也许 可能
全部 ~ 部分
整个 ~ 部分
许多 ~ 少量
大量 ~ 少量
多数 ~ 少数
够 ~ 不够
质量 ~ 数量
以上 ~ 以下
以内 ~ 以外
高于 ~ 低于
高价 ~ 低价
高温 ~ 低温
降温 ~ 升温
穷 ~ 富
节约 ~ 浪费
省 ~ 浪费 花
赚 ~ 花
收入 ~ 支出
免费 ~ 收费
打折 ~ 涨价
降价 ~ 涨价
成功 ~ 失败
赢 ~ 输
胜利 ~ 失败
得到 ~ 失去
获得 ~ 失去
取得 ~ 失去
错过 ~ 赶上
丢 ~ 找到
扔 ~ 捡
记得 ~ 忘记 忘
记 ~ 忘
记住 ~ 忘记
同意 ~ 反对
支持 ~ 反对
答应 ~ 拒绝
接受 ~ 拒绝
允许 ~ 禁止
相信 ~ 怀疑
表扬 ~ 批评
坚持 ~ 放弃
重视 ~ 忽视
尊重 ~ 轻视
保护 ~ 破坏
理解 ~ 误会
竞争 ~ 合作
结婚 ~ 离婚
出生 ~ 去世
活 ~ 死
参加 ~ 退出
加入 ~ 退出
出现 ~ 消失
改变 ~ 保持
分开 ~ 一起
聚 ~ 分开
住院 ~ 出院
入住 ~ 退房
起飞 ~ 降落
出发 ~ 到达
离开 ~ 到达 到来
进入 ~ 离开
入口 ~ 出口
提前 ~ 推迟
准时 ~ 迟到
晚点 ~ 准时
按时 ~ 迟到
来得及 ~ 来不及
原因 ~ 结果
过程 ~ 结果
理想 ~ 现实
浪漫 ~ 现实
故意 ~ 无意
正式 ~ 随便
严格 ~ 随便
城市 ~ 农村
城 ~ 村
市区 ~ 郊区
晴 ~ 阴
动物 ~ 植物
作者 ~ 读者
演员 ~ 观众
导游 ~ 游客
招聘 ~ 应聘
面试 ~ 笔试
复习 ~ 预习
抬头 ~ 低头
点头 ~ 摇头
自己 ~ 别人
对方 ~ 自己
公共 ~ 私人
中餐 ~ 西餐
远离 ~ 靠近
双 ~ 单
可以 ~ 不行
行 ~ 不行
动 ~ 停
休息 ~ 工作
工作日 ~ 节假日
假期 ~ 工作日
陌生 ~ 熟悉
严重 ~ 轻微
内容 ~ 形式
口语 ~ 书面语
加快 ~ 减慢
不久 ~ 好久
起来 ~ 坐下
加强 ~ 减弱`;
// Từ ngoài bài học: pinyin, nghĩa
const SYNX={不用谢:['bú yòng xiè','không cần cảm ơn'],拜拜:['bái bái','tạm biệt (thân mật)'],招待:['zhāo dài','tiếp đãi'],讲话:['jiǎng huà','nói chuyện, phát biểu'],谈话:['tán huà','nói chuyện, trao đổi'],岁数:['suì shu','tuổi (người lớn tuổi)'],搞:['gǎo','làm (khẩu ngữ)'],钟头:['zhōng tóu','tiếng đồng hồ (khẩu ngữ)'],礼拜:['lǐ bài','tuần (khẩu ngữ)'],美味:['měi wèi','ngon'],的确:['dí què','quả thật'],打听:['dǎ ting','hỏi thăm'],如何:['rú hé','như thế nào (văn viết)'],到达:['dào dá','đến nơi'],瞧:['qiáo','nhìn, xem (khẩu ngữ)'],忙碌:['máng lù','bận rộn'],寻找:['xún zhǎo','tìm kiếm'],等待:['děng dài','chờ đợi'],念:['niàn','đọc thành tiếng'],服装:['fú zhuāng','trang phục'],物品:['wù pǐn','đồ vật'],不舒服:['bù shū fu','không khoẻ, khó chịu'],疲劳:['pí láo','mệt mỏi'],替:['tì','thay cho'],盼望:['pàn wàng','mong chờ'],期待:['qī dài','mong đợi'],迅速:['xùn sù','nhanh chóng'],老公:['lǎo gōng','chồng (thân mật)'],老婆:['lǎo po','vợ (thân mật)'],始终:['shǐ zhōng','từ đầu đến cuối'],当心:['dāng xīn','coi chừng'],位置:['wèi zhi','vị trí'],挑:['tiāo','chọn, lựa'],摆:['bǎi','bày, đặt'],总共:['zǒng gòng','tổng cộng'],利用:['lì yòng','tận dụng'],似乎:['sì hū','dường như'],修改:['xiū gǎi','chỉnh sửa'],从前:['cóng qián','ngày trước'],未来:['wèi lái','tương lai'],应当:['yīng dāng','nên'],改善:['gǎi shàn','cải thiện'],安心:['ān xīn','an tâm'],舒适:['shū shì','thoải mái, dễ chịu'],近来:['jìn lái','gần đây'],碰见:['pèng jiàn','tình cờ gặp'],立刻:['lì kè','lập tức'],交换:['jiāo huàn','trao đổi cho nhau'],用功:['yòng gōng','chăm học'],处理:['chǔ lǐ','xử lý'],本人:['běn rén','bản thân, đích thân'],赞成:['zàn chéng','tán thành'],春节:['chūn jié','Tết Nguyên đán'],出名:['chū míng','nổi tiếng'],客户:['kè hù','khách hàng (đối tác)'],怪:['guài','lạ'],老实:['lǎo shi','thật thà'],薪水:['xīn shui','lương'],起码:['qǐ mǎ','ít nhất'],塞车:['sāi chē','kẹt xe'],理由:['lǐ yóu','lý do'],延期:['yán qī','dời ngày'],沟通:['gōu tōng','trao đổi cho hiểu nhau'],尊敬:['zūn jìng','kính trọng'],称赞:['chēng zàn','khen'],主动:['zhǔ dòng','chủ động'],店员:['diàn yuán','nhân viên cửa hàng'],网络:['wǎng luò','mạng'],品尝:['pǐn cháng','nếm, thưởng thức'],随意:['suí yì','tuỳ ý'],刚好:['gāng hǎo','vừa khéo'],联络:['lián luò','liên lạc'],平安:['píng ān','bình an'],温暖:['wēn nuǎn','ấm áp'],游览:['yóu lǎn','đi tham quan'],严:['yán','nghiêm'],力量:['lì liàng','sức mạnh'],情绪:['qíng xù','cảm xúc, tâm trạng'],惊讶:['jīng yà','kinh ngạc'],遗憾:['yí hàn','đáng tiếc'],出色:['chū sè','xuất sắc'],不然:['bù rán','nếu không thì'],状况:['zhuàng kuàng','tình trạng'],及格:['jí gé','đủ điểm đỗ'],差别:['chā bié','sự khác biệt'],造成:['zào chéng','gây ra (việc xấu)'],居然:['jū rán','không ngờ lại'],就算:['jiù suàn','cho dù'],亲人:['qīn rén','người thân'],预订:['yù dìng','đặt trước'],
薄:['báo','mỏng'],浅:['qiǎn','nông, nhạt'],弱:['ruò','yếu'],暗:['àn','tối'],陌生:['mò shēng','xa lạ'],闲:['xián','rảnh'],整齐:['zhěng qí','gọn gàng'],丑:['chǒu','xấu xí'],难吃:['nán chī','khó ăn, dở'],臭:['chòu','thối'],淡:['dàn','nhạt'],回国:['huí guó','về nước'],国内:['guó nèi','trong nước'],母语:['mǔ yǔ','tiếng mẹ đẻ'],本地:['běn dì','tại địa phương'],归还:['guī huán','trả lại'],升:['shēng','lên, tăng'],年初:['nián chū','đầu năm'],敌人:['dí rén','kẻ địch'],主人:['zhǔ rén','chủ nhà'],单独:['dān dú','một mình, riêng'],恨:['hèn','hận, ghét'],痛苦:['tòng kǔ','đau khổ'],胆小:['dǎn xiǎo','nhát gan'],自卑:['zì bēi','tự ti'],谦虚:['qiān xū','khiêm tốn'],勤快:['qín kuai','siêng năng'],冷淡:['lěng dàn','lạnh nhạt'],大方:['dà fang','tự nhiên, rộng rãi'],消极:['xiāo jí','tiêu cực'],吵:['chǎo','ồn'],模糊:['mó hu','mờ, không rõ'],单调:['dān diào','đơn điệu'],过时:['guò shí','lỗi thời'],无效:['wú xiào','không có hiệu lực'],没用:['méi yòng','vô ích'],次要:['cì yào','thứ yếu'],间接:['jiàn jiē','gián tiếp'],否定:['fǒu dìng','phủ định'],升温:['shēng wēn','nóng lên'],支出:['zhī chū','chi ra'],涨价:['zhǎng jià','tăng giá'],胜利:['shèng lì','thắng lợi'],捡:['jiǎn','nhặt'],记住:['jì zhù','nhớ kỹ'],忽视:['hū shì','coi nhẹ, bỏ qua'],轻视:['qīng shì','xem thường'],破坏:['pò huài','phá hoại'],合作:['hé zuò','hợp tác'],离婚:['lí hūn','ly hôn'],去世:['qù shì','qua đời'],退出:['tuì chū','rút khỏi'],消失:['xiāo shī','biến mất'],保持:['bǎo chí','giữ nguyên'],退房:['tuì fáng','trả phòng'],现实:['xiàn shí','thực tế'],无意:['wú yì','vô ý'],低头:['dī tóu','cúi đầu'],摇头:['yáo tóu','lắc đầu'],私人:['sī rén','riêng tư, cá nhân'],靠近:['kào jìn','lại gần'],单:['dān','đơn, lẻ'],含义:['hán yì','hàm ý, nghĩa'],特征:['tè zhēng','đặc trưng'],义务:['yì wù','nghĩa vụ'],次序:['cì xù','thứ tự trước sau'],那时:['nà shí','khi đó'],处处:['chù chù','khắp nơi'],患者:['huàn zhě','bệnh nhân (văn viết)'],表达:['biǎo dá','diễn đạt'],品牌:['pǐn pái','thương hiệu'],买卖:['mǎi mai','việc buôn bán'],确保:['què bǎo','bảo đảm chắc chắn'],欺骗:['qī piàn','lừa dối'],轻微:['qīng wēi','nhẹ, không đáng kể'],形式:['xíng shì','hình thức'],书面语:['shū miàn yǔ','ngôn ngữ viết'],减慢:['jiǎn màn','chậm lại'],坐下:['zuò xià','ngồi xuống'],减弱:['jiǎn ruò','yếu đi']};
// Phân biệt từ dễ nhầm. Mỗi dòng: các từ|giải thích|câu|câu… ; câu: "chữ pinyin/…~nghĩa~vị trí từ cần chọn~các từ chọn sai" (bỏ trống phần cuối: chỉ để xem, không hỏi, vì từ khác cũng đúng).
// Câu lấy nguyên văn từ câu đã có tiếng trong app; từ chọn sai phải sai hẳn khi ghép vào câu.
const DIFF=`高兴 开心 快乐 愉快|高兴 là vui vì một việc vừa xảy ra, ví dụ gặp ai đó. 开心 thân mật hơn, hay nói khi chơi vui. 快乐 là niềm vui lâu dài, đi với lời chúc ngày lễ. 愉快 trang trọng, tả chuyến đi, buổi nói chuyện, việc hợp tác.|认识 rèn shi/你 nǐ/我 wǒ/也 yě/很 hěn/高兴 gāo xìng/。~Tôi cũng rất vui được quen bạn.~5~快乐|祝 zhù/您 nín/全家 quán jiā/节日 jié rì/快乐 kuài lè/！~Chúc cả nhà anh chị ngày lễ vui vẻ ạ!~4~高兴|希望 xī wàng/我们 wǒ men/合作 hé zuò/愉快 yú kuài/！~Mong chúng ta hợp tác vui vẻ!~3~高兴|孩子们 hái zi men/玩 wán/得 de/很 hěn/开心 kāi xīn/。~Bọn trẻ chơi rất vui.~4~
认识 知道 了解|认识 là quen mặt, biết một người hay một chữ. 知道 là biết một thông tin. 了解 là hiểu rõ, biết sâu về người hay việc.|我 wǒ/不 bú/认识 rèn shi/这个 zhè ge/字 zì/。~Tôi không biết chữ này.~2~了解|你 nǐ/知道 zhī dao/他 tā/在 zài/哪儿 nǎr/吗 ma/？~Bạn biết anh ấy ở đâu không?~1~认识 了解|你们 nǐ men/互相 hù xiāng/认识 rèn shi/吗 ma/？~Các bạn quen nhau không?~2~知道|我 wǒ/想 xiǎng/了解 liǎo jiě/一下 yí xià/情况 qíng kuàng/。~Tôi muốn tìm hiểu tình hình.~2~认识
懂 明白 理解|懂 là hiểu vì có kiến thức: hiểu bài, hiểu tiếng. 明白 là đã rõ ý người khác. 理解 là hiểu và thông cảm cho hoàn cảnh, tình cảm của người ta.|公司 gōng sī/需要 xū yào/懂 dǒng/技术 jì shù/的 de/人 rén/。~Công ty cần người hiểu kỹ thuật.~2~明白|朋友 péng you/要 yào/互相 hù xiāng/理解 lǐ jiě/。~Bạn bè phải hiểu nhau.~3~懂|你 nǐ/明白 míng bai/我 wǒ/的 de/意思 yì si/吗 ma/？~Bạn hiểu ý tôi không?~1~|这 zhè/句 jù/话 huà/不 bù/好 hǎo/理解 lǐ jiě/。~Câu này khó hiểu.~5~
说 讲 谈|说 là nói, dùng rộng nhất, kể cả nói một thứ tiếng. 讲 là giảng, kể: kể chuyện, giảng bài. 谈 là trao đổi hai chiều về một việc: bàn giá cả, bàn chuyện làm ăn.|给 gěi/孩子 hái zi/讲 jiǎng/个 gè/故事 gù shi/。~Kể cho con nghe một câu chuyện.~2~谈|他们 tā men/在 zài/谈 tán/生意 shēng yi/。~Họ đang bàn chuyện làm ăn.~2~说 讲|老师 lǎo shī/讲 jiǎng/得 de/很 hěn/清楚 qīng chu/。~Thầy giảng rất rõ.~1~谈|我 wǒ/可以 kě yǐ/用 yòng/英语 yīng yǔ/说 shuō/吗 ma/？~Tôi nói bằng tiếng Anh được không ạ?~4~谈
次 遍 趟|Cả ba đều đếm số lần. 次 đếm chung. 遍 là làm từ đầu đến cuối một lượt: đọc, nghe, xem hết. 趟 đếm lượt đi về, hoặc chuyến tàu xe.|这 zhè/本 běn/书 shū/我 wǒ/看 kàn/了 le/三 sān/遍 biàn/。~Cuốn này tôi đọc ba lượt.~7~趟|我 wǒ/去 qù/了 le/一 yí/趟 tàng/银行 yín háng/。~Tôi ra ngân hàng một chuyến.~4~遍|这个 zhè ge/药 yào/一 yì/天 tiān/吃 chī/两 liǎng/次 cì/。~Thuốc này một ngày uống hai lần.~6~遍 趟|他 tā/跑 pǎo/了 le/三 sān/趟 tàng/医院 yī yuàn/。~Anh ấy chạy ra bệnh viện ba lượt.~4~遍
二 两|Đứng trước lượng từ thì dùng 两: hai người là 两个人. 二 dùng khi đọc số, số thứ tự, tầng, ngày tháng và trong số lớn như 二十.|我 wǒ/姐姐 jiě jie/有 yǒu/两 liǎng/个 ge/孩子 hái zi/。~Chị tôi có hai con.~3~二|国际 guó jì/航班 háng bān/在 zài/二 èr/楼 lóu/。~Chuyến bay quốc tế ở tầng hai.~3~两|楼下 lóu xià/有 yǒu/两 liǎng/辆 liàng/出租车 chū zū chē/。~Dưới nhà có hai chiếc taxi.~2~二|我 wǒ/二 èr/十 shí/五 wǔ/岁 suì/。/你 nǐ/呢 ne/？~Tôi 25 tuổi. Còn bạn?~1~两
几 多少|几 hỏi số nhỏ, thường dưới mười, và bắt buộc có lượng từ theo sau. 多少 hỏi số bất kỳ, lượng từ có thể bỏ. Hỏi tiền và số điện thoại dùng 多少.|小朋友 xiǎo péng yǒu/，/你 nǐ/几 jǐ/岁 suì/了 le/？~Bạn nhỏ, cháu mấy tuổi rồi?~3~多少|你 nǐ/的 de/手机 shǒu jī/号 hào/是 shì/多少 duō shao/？~Số điện thoại của bạn là bao nhiêu?~5~几|准确 zhǔn què/的 de/时间 shí jiān/是 shì/几 jǐ/点 diǎn/？~Giờ chính xác là mấy giờ?~4~多少|可以 kě yǐ/。/多少 duō shao/钱 qián/一 yì/张 zhāng/？~Được. Bao nhiêu tiền một vé?~2~几
做 干 办 弄|做 là làm, dùng rộng nhất: làm việc, nấu ăn. 干 là khẩu ngữ, hay nói về công việc chân tay. 办 là lo một thủ tục, giải quyết một việc. 弄 là khẩu ngữ, hay chỉ làm cho thành ra thế nào đó: làm bẩn, làm mất.|我 wǒ/想 xiǎng/办 bàn/一 yì/张 zhāng/银行卡 yín háng kǎ/。~Tôi muốn làm một thẻ ngân hàng.~2~干|别 bié/把 bǎ/衣服 yī fu/弄 nòng/脏 zāng/了 le/。~Đừng làm bẩn quần áo.~3~办 做|这样 zhè yàng/啊 a/，/那 nà/怎么 zěn me/办 bàn/？~Vậy à, thế làm sao bây giờ?~5~做 弄|你 nǐ/在 zài/干 gàn/什么 shén me/？~Bạn đang làm gì thế?~2~
想 要 打算|想 là muốn, nói nhẹ nhàng. 要 chắc chắn hơn: nhất định muốn, hoặc phải làm. 打算 là đã có dự định, kế hoạch. Nhờ vả thì nói 我想 cho lịch sự.|你 nǐ/今后 jīn hòu/有 yǒu/什么 shén me/打算 dǎ suàn/？~Sau này bạn có dự định gì?~4~想 要|新年 xīn nián/你 nǐ/打算 dǎ suàn/怎么 zěn me/过 guò/？~Năm mới bạn định đón thế nào?~2~|要 yào/一 yí/个 ge/大 dà/的 de/，/谢谢 xiè xie/。~Lấy một cái to, cảm ơn.~~|我 wǒ/想 xiǎng/办 bàn/一 yì/张 zhāng/银行卡 yín háng kǎ/。~Tôi muốn làm một thẻ ngân hàng.~1~
喜欢 爱好|喜欢 là động từ: thích làm gì, thích ai. 爱好 là danh từ: sở thích. Không nói 我的喜欢是.|我 wǒ/的 de/爱好 ài hào/是 shì/画画儿 huà huàr/。~Sở thích của tôi là vẽ tranh.~2~喜欢|我 wǒ/喜欢 xǐ huan/安静 ān jìng/的 de/地方 dì fang/。~Tôi thích chỗ yên tĩnh.~1~爱好|你 nǐ/有 yǒu/什么 shén me/爱好 ài hào/？~Bạn có sở thích gì?~3~喜欢|你 nǐ/最 zuì/喜欢 xǐ huan/哪个 nǎ ge/季节 jì jié/？~Bạn thích mùa nào nhất?~2~爱好
会 能 可以|会 là biết làm nhờ đã học. 能 là đủ sức hoặc đủ điều kiện để làm. 可以 là được phép. Hỏi xin thì dùng 可以 hoặc 能.|你 nǐ/竟然 jìng rán/会 huì/弹钢琴 tán gāng qín/呀 ya/！~Không ngờ bạn biết chơi piano đấy!~2~可以|我 wǒ/的 de/电脑 diàn nǎo/不 bù/能 néng/开机 kāi jī/。~Máy tính của tôi không bật được.~4~会|我 wǒ/会 huì/说 shuō/一点儿 yì diǎnr/汉语 hàn yǔ/。~Tôi biết nói một chút tiếng Trung.~1~|这儿 zhèr/可以 kě yǐ/拍照 pāi zhào/吗 ma/？~Ở đây chụp ảnh được không?~1~会
有点儿 一点儿|有点儿 đứng trước tính từ và thường là ý chê, không vừa lòng. 一点儿 đứng sau tính từ, nghĩa là hơn một chút, hoặc đứng trước danh từ, nghĩa là một ít.|这 zhè/件 jiàn/上衣 shàng yī/有点儿 yǒu diǎnr/大 dà/。~Cái áo này hơi rộng.~3~一点儿|你 nǐ/能 néng/说 shuō/慢 màn/一点儿 yì diǎnr/吗 ma/？~Bạn nói chậm chút được không?~4~有点儿|我 wǒ/的 de/右 yòu/手 shǒu/有点儿 yǒu diǎnr/疼 téng/。~Tay phải tôi hơi đau.~4~一点儿|他 tā/比 bǐ/以前 yǐ qián/胖 pàng/一点儿 yì diǎnr/。~Anh ấy mập hơn trước một chút.~4~有点儿
看 看见 见 见面|看 là nhìn, xem, đọc. 看见 là nhìn và đã thấy. 见 là gặp. 见面 cũng là gặp mặt nhưng không có tân ngữ theo sau: nói 跟他见面, không nói 见面他.|我 wǒ/昨天 zuó tiān/跟 gēn/他 tā/见面 jiàn miàn/了 le/。~Hôm qua tôi gặp anh ấy.~4~见 看见|我 wǒ/到 dào/了 le/，/没 méi/看见 kàn jiàn/你 nǐ/。~Tôi đến rồi, không thấy bạn đâu.~5~见面|我们 wǒ men/几 jǐ/点 diǎn/见面 jiàn miàn/？~Mình gặp nhau mấy giờ?~3~看见|你 nǐ/最 zuì/想 xiǎng/看 kàn/什么 shén me/动物 dòng wù/？~Bạn muốn xem con vật nào nhất?~3~
听 听见|听 là hành động nghe. 听见 là kết quả: đã nghe thấy. Không nghe thấy là 没听见.|对不起 duì bu qǐ/，/我 wǒ/没 méi/听见 tīng jiàn/。~Xin lỗi, tôi không nghe thấy.~4~|他 tā/戴 dài/着 zhe/耳机 ěr jī/听 tīng/音乐 yīn yuè/。~Anh ấy đeo tai nghe nghe nhạc.~4~听见|你 nǐ/接着 jiē zhe/说 shuō/，/我 wǒ/在 zài/听 tīng/。~Bạn nói tiếp đi, tôi đang nghe.~6~听见
觉得 以为|觉得 là cảm thấy, nghĩ rằng. 以为 là cứ tưởng, và sự thật thì không phải vậy.|我 wǒ/以为 yǐ wéi/今天 jīn tiān/是 shì/周 zhōu/五 wǔ/。~Tôi cứ tưởng hôm nay thứ Sáu.~1~|我 wǒ/觉得 jué de/今天 jīn tiān/不 bù/冷 lěng/。~Tôi thấy hôm nay không lạnh.~1~|太 tài/好 hǎo/了 le/，/我 wǒ/还 hái/以为 yǐ wéi/要 yào/换 huàn/新 xīn/的 de/。~May quá, em cứ tưởng phải thay mới.~6~觉得|是 shì/啊 a/，/我 wǒ/也 yě/这么 zhè me/觉得 jué de/。~Đúng thế, tôi cũng thấy vậy.~6~以为
认为 以为|认为 là cho rằng, nêu ý kiến nghiêm túc. 以为 là cứ tưởng mà hoá ra sai. Hai chữ gần giống nhau nhưng nghĩa khác hẳn.|我 wǒ/认为 rèn wéi/这样 zhè yàng/更 gèng/好 hǎo/。~Tôi cho rằng thế này tốt hơn.~1~以为|太 tài/好 hǎo/了 le/，/我 wǒ/还 hái/以为 yǐ wéi/要 yào/换 huàn/新 xīn/的 de/。~May quá, em cứ tưởng phải thay mới.~6~认为|你 nǐ/认为 rèn wéi/应该 yīng gāi/怎么 zěn me/做 zuò/？~Theo bạn nên làm thế nào?~1~
时间 时候|时间 là thời gian, lượng thời gian: có thời gian, mất bao lâu. 时候 là lúc, khi: lúc nào, khi cười.|合同 hé tong/要 yào/签 qiān/多长 duō cháng/时间 shí jiān/？~Hợp đồng phải ký bao lâu?~4~时候|第一 dì yī/次 cì/是 shì/什么 shén me/时候 shí hou/？~Lần đầu là khi nào?~4~时间|她 tā/笑 xiào/的 de/时候 shí hou/很 hěn/可爱 kě ài/。~Lúc cười cô ấy rất đáng yêu.~3~时间|您 nín/这 zhè/周 zhōu/哪 nǎ/天 tiān/有 yǒu/时间 shí jiān/？~Tuần này anh/chị rảnh hôm nào ạ?~6~时候
漂亮 好看 美|漂亮 khen người, đồ vật, cả việc làm đẹp mắt. 好看 khẩu ngữ hơn, khen được cả nam lẫn nữ, phim hay, sách hay. 美 trang trọng hơn, thường tả phong cảnh, tâm hồn.|我 wǒ/觉得 jué de/这 zhè/本 běn/书 shū/很 hěn/好看 hǎo kàn/。~Tôi thấy quyển sách này rất hay.~6~漂亮 美|这里 zhè lǐ/的 de/景色 jǐng sè/真 zhēn/美 měi/。~Phong cảnh ở đây đẹp thật.~4~|今天 jīn tiān/打扮 dǎ ban/得 de/真 zhēn/漂亮 piào liang/。~Hôm nay diện đẹp quá.~4~|你 nǐ/穿 chuān/白 bái/衬衫 chèn shān/很 hěn/好看 hǎo kàn/。~Bạn mặc sơ mi trắng rất đẹp.~5~
还 再 又|又 là lại, việc đã lặp lại rồi. 再 là lại, việc sắp lặp lại. 还 là vẫn, vẫn còn, hoặc còn thêm.|你 nǐ/怎么 zěn me/又 yòu/迟到 chí dào/了 le/？~Sao bạn lại đến muộn nữa rồi?~2~再|没 méi/吃饱 chī bǎo/，/再 zài/来 lái/一 yì/碗 wǎn/。~Chưa no, cho thêm bát nữa.~3~又|手机 shǒu jī/的 de/价格 jià gé/又 yòu/降 jiàng/了 le/。~Giá điện thoại lại giảm rồi.~3~再|您 nín/能 néng/再 zài/解释 jiě shì/一下 yí xià/吗 ma/？~Anh chị giải thích thêm được không?~2~又|他 tā/刚才 gāng cái/还 hái/在 zài/这儿 zhèr/。~Vừa nãy anh ấy còn ở đây.~2~再
帮 帮助 帮忙|帮 cộng người cộng việc là cách nói thường ngày. 帮助 trang trọng hơn, làm được cả danh từ. 帮忙 không có tân ngữ theo sau: nói 帮我的忙 chứ không nói 帮忙我.|帮 bāng/我 wǒ/拿 ná/一下 yí xià/行李箱 xíng li xiāng/。~Cầm giúp tôi cái va li.~0~帮忙|谢谢 xiè xie/你 nǐ/来 lái/帮忙 bāng máng/。~Cảm ơn bạn đến giúp.~3~帮|再次 zài cì/感谢 gǎn xiè/您 nín/的 de/帮助 bāng zhù/。~Một lần nữa cảm ơn sự giúp đỡ của anh.~4~帮|你 nǐ/需要 xū yào/帮忙 bāng máng/吗 ma/？~Bạn cần giúp không?~2~帮
给 对 跟|给 là cho, đưa tới ai: mua cho, gọi điện cho. 对 là đối với, hướng tới ai: tốt với, hài lòng với. 跟 là cùng với: gặp, bàn bạc, so sánh với.|我 wǒ/给 gěi/她 tā/买 mǎi/了 le/一 yì/本 běn/书 shū/。~Mình mua cho bạn ấy một quyển sách.~1~对 跟|你 nǐ/对 duì/新 xīn/房子 fáng zi/满意 mǎn yì/吗 ma/？~Bạn có hài lòng với nhà mới không?~1~给 跟|我 wǒ/昨天 zuó tiān/跟 gēn/他 tā/见面 jiàn miàn/了 le/。~Hôm qua tôi gặp anh ấy.~2~给 对|我 wǒ/的 de/看法 kàn fǎ/跟 gēn/你 nǐ/一样 yí yàng/。~Quan điểm của tôi giống bạn.~3~给 对
因为 由于|Cả hai là "bởi vì". 因为 dùng được trong mọi lúc. 由于 là văn viết, thường đứng ở vế đầu và hay đi với 因此.|他 tā/没 méi/来 lái/，/因为 yīn wèi/他 tā/很 hěn/忙 máng/。~Anh ấy không đến vì anh ấy rất bận.~4~由于|由于 yóu yú/下雨 xià yǔ/，/比赛 bǐ sài/推迟 tuī chí/了 le/。~Do mưa, trận đấu bị hoãn.~~
所以 因此 于是|所以 là "nên", đi cặp với 因为. 因此 là "vì thế", dùng trong văn viết. 于是 là "thế rồi", kể việc này xong thì làm luôn việc kia.|因为 yīn wèi/下雨 xià yǔ/，/所以 suǒ yǐ/我 wǒ/没 méi/去 qù/。~Vì trời mưa nên tôi không đi.~3~于是|他 tā/饿 è/了 le/，/于是 yú shì/去 qù/买 mǎi/包子 bāo zi/。~Anh ấy đói, thế là đi mua bánh bao.~4~|他 tā/很 hěn/努力 nǔ lì/，/因此 yīn cǐ/成绩 chéng jì/很 hěn/好 hǎo/。~Anh ấy rất cố gắng, vì vậy điểm cao.~4~于是
但是 不过 却|但是 là "nhưng", dùng rộng. 不过 nhẹ hơn, hay dùng khi nói chuyện. 却 đứng sau chủ ngữ, tỏ ý trái với mong đợi.|我 wǒ/等 děng/了 le/很 hěn/久 jiǔ/，/他 tā/却 què/没 méi/来 lái/。~Tôi đợi mãi mà anh ấy lại không đến.~7~但是 不过|虽然 suī rán/下雨 xià yǔ/，/但是 dàn shì/不 bù/冷 lěng/。~Tuy trời mưa nhưng không lạnh.~3~|很 hěn/好看 hǎo kàn/，/不过 bú guò/太 tài/贵 guì/了 le/。~Đẹp lắm, có điều đắt quá.~3~|东西 dōng xi/很 hěn/贵 guì/，/质量 zhì liàng/却 què/不 bù/好 hǎo/。~Đồ thì đắt mà chất lượng lại kém.~5~但是 不过
还是 或者|Cả hai là "hoặc, hay". 还是 dùng trong câu hỏi để người ta chọn. 或者 dùng trong câu kể.|你 nǐ/喝茶 hē chá/还是 hái shi/喝 hē/咖啡 kā fēi/？~Bạn uống trà hay cà phê?~2~或者|周六 zhōu liù/或者 huò zhě/周日 zhōu rì/都 dōu/可以 kě yǐ/。~Thứ Bảy hoặc Chủ nhật đều được.~1~|在 zài/这儿 zhèr/喝 hē/还是 hái shì/带走 dài zǒu/？~Uống ở đây hay mang đi?~3~或者|我 wǒ/周末 zhōu mò/看书 kàn shū/或者 huò zhě/看 kàn/电影 diàn yǐng/。~Cuối tuần tôi đọc sách hoặc xem phim.~3~还是
一会儿 一下|一会儿 là một lúc, một quãng thời gian. 一下 đứng sau động từ cho lời nói nhẹ đi: làm thử, làm nhanh một cái.|我 wǒ/想 xiǎng/躺 tǎng/一会儿 yí huìr/。~Tôi muốn nằm một lát.~3~|那个 nà ge/，/我 wǒ/想 xiǎng/问 wèn/一下 yí xià/。~À ừm, cho mình hỏi chút.~5~一会儿|我 wǒ/一会儿 yí huìr/就 jiù/到 dào/。~Lát nữa tôi đến ngay.~1~一下|在 zài/我 wǒ/家 jiā/多 duō/坐 zuò/一会儿 yí huìr/嘛 ma/！~Ở nhà mình ngồi thêm lát nữa đi!~5~
别的 其他 另外|别的 và 其他 là "cái khác, những cái còn lại", 别的 khẩu ngữ hơn. 另外 là "một cái khác nữa" đã xác định, hoặc "ngoài ra" ở đầu câu.|另外 lìng wài/，/还 hái/要 yào/买 mǎi/椅子 yǐ zi/。~Ngoài ra còn phải mua ghế.~0~别的|我们 wǒ men/说 shuō/点儿 diǎnr/别的 bié de/吧 ba/。~Mình nói chuyện khác đi.~3~另外|我 wǒ/想 xiǎng/看 kàn/另外 lìng wài/一个 yí ge/。~Tôi muốn xem cái khác.~3~别的|有 yǒu/没有 méi yǒu/别的 bié de/颜色 yán sè/？~Có màu khác không?~2~另外
特别 尤其|特别 là đặc biệt, rất. 尤其 là "nhất là", chọn ra một cái nổi bật trong nhóm vừa nói, hay đi với 是.|爬山 pá shān/以后 yǐ hòu/腿 tuǐ/特别 tè bié/疼 téng/。~Leo núi xong chân đau ghê.~3~|我 wǒ/喜欢 xǐ huan/水果 shuǐ guǒ/，/尤其 yóu qí/是 shì/西瓜 xī guā/。~Tôi thích trái cây, nhất là dưa hấu.~4~|这里 zhè lǐ/很 hěn/热 rè/，/尤其 yóu qí/是 shì/夏天 xià tiān/。~Ở đây nóng, nhất là mùa hè.~4~
像 好像|像 là giống, so sánh hai thứ. 好像 còn có nghĩa là hình như, đoán mà chưa chắc.|他们 tā men/俩 liǎ/长得 zhǎng de/很 hěn/像 xiàng/。~Hai người họ trông rất giống nhau.~4~好像|好像 hǎo xiàng/要 yào/下雨 xià yǔ/了 le/。~Hình như sắp mưa.~0~|我 wǒ/好像 hǎo xiàng/见过 jiàn guo/你 nǐ/。~Hình như tôi gặp bạn rồi.~1~像|两 liǎng/个 gè/国家 guó jiā/的 de/文化 wén huà/很 hěn/像 xiàng/。~Văn hoá hai nước rất giống nhau.~6~好像
照顾 关心|照顾 là chăm sóc bằng việc làm cụ thể. 关心 là quan tâm, để ý đến.|我 wǒ/要 yào/照顾 zhào gù/孩子 hái zi/。~Tôi phải chăm con.~2~|他 tā/不 bù/关心 guān xīn/别人 bié rén/。~Anh ta không quan tâm người khác.~2~|照顾 zhào gù/好 hǎo/自己 zì jǐ/。~Tự chăm sóc mình nhé.~0~关心|妈妈 mā ma/很 hěn/关心 guān xīn/我 wǒ/。~Mẹ rất quan tâm tôi.~2~
认真 仔细|认真 là thái độ nghiêm túc, làm hết lòng. 仔细 là tỉ mỉ, để ý từng chi tiết.|别 bié/笑 xiào/了 le/，/我 wǒ/是 shì/认真 rèn zhēn/的 de/。~Đừng cười nữa, tôi nói thật đấy.~6~仔细|仔细 zǐ xì/想想 xiǎng xiang/。~Nghĩ kỹ xem.~0~|请 qǐng/仔细 zǐ xì/看 kàn/。~Hãy xem kỹ.~1~|他 tā/最 zuì/大 dà/的 de/优点 yōu diǎn/是 shì/认真 rèn zhēn/。~Ưu điểm lớn nhất của anh ấy là nghiêm túc.~6~
变 变化 改变|变 là trở nên, theo sau là tính từ. 变化 thường là danh từ: sự thay đổi. 改变 là động từ có tân ngữ: làm cho cái gì thay đổi.|天气 tiān qì/变 biàn/冷 lěng/了 le/。~Trời trở lạnh rồi.~1~变化 改变|这个 zhè ge/城市 chéng shì/变化 biàn huà/很 hěn/大 dà/。~Thành phố này thay đổi rất nhiều.~2~变|知识 zhī shi/可以 kě yǐ/改变 gǎi biàn/生活 shēng huó/。~Kiến thức có thể thay đổi cuộc sống.~2~变化 变|他 tā/改变 gǎi biàn/主意 zhǔ yi/了 le/。~Anh ấy đổi ý rồi.~1~变化
以后 后来 然后|以后 là sau khi, sau này, nói được cả tương lai. 后来 là "về sau", chỉ kể chuyện đã qua. 然后 là "rồi sau đó", nối hai việc theo thứ tự.|先 xiān/洗手 xǐ shǒu/，/然后 rán hòu/吃饭 chī fàn/。~Rửa tay trước rồi ăn cơm.~3~后来 以后|后来 hòu lái/我们 wǒ men/成 chéng/了 le/好 hǎo/朋友 péng you/。~Về sau chúng tôi thành bạn thân.~0~|下课 xià kè/以后 yǐ hòu/我 wǒ/去 qù/找 zhǎo/你 nǐ/。~Tan học xong tôi đi tìm bạn.~1~后来 然后|以后 yǐ hòu/请 qǐng/大家 dà jiā/多多 duō duō/指教 zhǐ jiào/。~Sau này mong mọi người chỉ bảo nhiều ạ.~0~后来
刚 刚才|刚 là phó từ "vừa mới", đứng trước động từ. 刚才 là từ chỉ thời gian "lúc nãy", đứng được ở đầu câu.|刚才 gāng cái/谁 shéi/打电话 dǎ diàn huà/？~Vừa nãy ai gọi thế?~0~|我 wǒ/刚 gāng/来 lái/公司 gōng sī/，/还 hái/不 bù/熟悉 shú xī/。~Tôi mới vào công ty, còn chưa quen.~1~刚才|你 nǐ/刚才 gāng cái/说 shuō/什么 shén me/？~Bạn vừa nói gì?~1~|我 wǒ/刚 gāng/开始 kāi shǐ/学 xué/，/打 dǎ/得 de/不 bù/好 hǎo/。~Tôi mới học, chơi chưa giỏi.~1~刚才
才 就|才 tỏ ý muộn, chậm, khó: mãi mới. 就 tỏ ý sớm, nhanh, dễ: đã, liền. Câu có 才 thường không có 了 ở cuối.|直到 zhí dào/晚上 wǎn shang/他 tā/才 cái/回来 huí lái/。~Mãi đến tối anh ấy mới về.~3~就|他 tā/前天 qián tiān/就 jiù/回来 huí lái/了 le/。~Hôm kia anh ấy đã về rồi.~2~才|我 wǒ/一会儿 yí huìr/就 jiù/到 dào/。~Lát nữa tôi đến ngay.~2~才|他 tā/昨天 zuó tiān/才 cái/到 dào/北京 běi jīng/。~Hôm qua anh ấy mới đến Bắc Kinh.~2~
应该 必须|应该 là nên, lời khuyên hoặc lẽ phải. 必须 là bắt buộc, không làm không được.|你 nǐ/说 shuō/我 wǒ/应该 yīng gāi/怎么办 zěn me bàn/？~Bạn nói xem tôi nên làm thế nào?~3~必须|这 zhè/位 wèi/我 wǒ/应该 yīng gāi/怎么 zěn me/叫 jiào/？~Vị này tôi nên gọi thế nào?~3~必须|今天 jīn tiān/必须 bì xū/做完 zuò wán/。~Hôm nay phải làm xong.~1~|必须 bì xū/带 dài/护照 hù zhào/。~Bắt buộc mang hộ chiếu.~0~
经常 往往|经常 là thường xuyên, dùng cho cả quá khứ lẫn tương lai. 往往 là "thường thì", nói quy luật rút ra từ nhiều lần, phải kèm hoàn cảnh.|你 nǐ/经常 jīng cháng/锻炼 duàn liàn/身体 shēn tǐ/吗 ma/？~Bạn có thường tập thể dục không?~1~往往|忙 máng/的 de/时候 shí hou/往往 wǎng wǎng/会 huì/忘记 wàng jì/吃饭 chī fàn/。~Lúc bận người ta thường quên ăn.~3~|简单 jiǎn dān/的 de/往往 wǎng wǎng/最好 zuì hǎo/。~Cái đơn giản thường là tốt nhất.~2~|你 nǐ/经常 jīng cháng/来 lái/这儿 zhèr/吗 ma/？~Bạn hay đến đây không?~1~往往
提高 增加|提高 là nâng cao: trình độ, thành tích, chất lượng. 增加 là tăng thêm về số lượng: người, tiền, cân nặng.|我 wǒ/想 xiǎng/提高 tí gāo/汉语 hàn yǔ/水平 shuǐ píng/。~Tôi muốn nâng cao trình độ tiếng Trung.~2~增加|参加 cān jiā/的 de/人数 rén shù/增加 zēng jiā/了 le/。~Số người tham gia tăng rồi.~3~提高|怎么 zěn me/提高 tí gāo/听力 tīng lì/？~Làm sao để nghe tốt hơn?~1~增加|顾客 gù kè/增加 zēng jiā/了 le/很多 hěn duō/。~Khách tăng lên nhiều.~1~提高
难过 伤心 难受|难过 là buồn trong lòng. 伤心 nặng hơn, đau lòng đến phát khóc. 难受 là khó chịu, dùng được cho cơ thể.|他 tā/嗓子 sǎng zi/难受 nán shòu/。~Anh ấy khó chịu ở họng.~2~伤心 难过|他 tā/伤心 shāng xīn/地 de/哭 kū/了 le/。~Anh ấy khóc đau lòng.~1~|你 nǐ/哪儿 nǎr/难受 nán shòu/？~Bạn khó chịu ở đâu?~2~伤心|别 bié/难过 nán guò/，/还 hái/有 yǒu/机会 jī huì/。~Đừng buồn, vẫn còn cơ hội.~1~
害怕 担心 着急|害怕 là sợ. 担心 là lo, sợ chuyện không hay xảy ra. 着急 là sốt ruột, cuống lên vì gấp.|来得及 lái de jí/，/别 bié/着急 zháo jí/。~Vẫn kịp mà, đừng sốt ruột.~3~害怕|她 tā/害怕 hài pà/一个 yí ge/人 rén/住 zhù/。~Cô ấy sợ ở một mình.~1~着急|我 wǒ/有点儿 yǒu diǎnr/担心 dān xīn/考试 kǎo shì/。~Tôi hơi lo về kỳ thi.~2~着急|别 bié/着急 zháo jí/，/你 nǐ/慢慢 màn màn/说 shuō/。~Đừng vội, bạn cứ nói từ từ.~1~
恐怕 害怕|恐怕 là "e rằng, có lẽ", đoán một việc không hay. 害怕 là sợ hãi thật sự.|恐怕 kǒng pà/要 yào/下雨 xià yǔ/了 le/。~E là sắp mưa rồi.~0~害怕|今天 jīn tiān/恐怕 kǒng pà/做 zuò/不 bù/完 wán/。~Hôm nay e là làm không xong.~1~害怕|太 tài/高 gāo/了 le/，/我 wǒ/有点儿 yǒu diǎnr/害怕 hài pà/。~Cao quá, tôi hơi sợ.~6~恐怕|我 wǒ/恐怕 kǒng pà/去 qù/不了 bu liǎo/。~Tôi e là không đi được.~1~害怕
一定 肯定|Cả hai đều là "chắc chắn". 一定 còn dùng để hứa hoặc dặn: nhất định phải. 肯定 là khẳng định một phán đoán.|你 nǐ/一定 yí dìng/要 yào/小心 xiǎo xīn/。~Bạn nhất định phải cẩn thận.~1~肯定|下次 xià cì/我 wǒ/一定 yí dìng/注意 zhù yì/。~Lần sau em nhất định chú ý.~2~|放心 fàng xīn/，/这次 zhè cì/肯定 kěn dìng/不 bù/迟到 chí dào/！~Yên tâm, lần này chắc chắn không muộn!~3~|他 tā/肯定 kěn dìng/会 huì/来 lái/。~Anh ấy chắc chắn sẽ đến.~1~
经过 通过|经过 là đi ngang qua, trải qua. 通过 là nhờ vào một cách nào đó, hoặc thi đỗ, được duyệt.|我 wǒ/通过 tōng guò/朋友 péng you/认识 rèn shi/了 le/她 tā/。~Tôi quen cô ấy qua một người bạn.~1~经过|这 zhè/辆 liàng/车 chē/经过 jīng guò/火车站 huǒ chē zhàn/吗 ma/？~Xe này có đi qua ga tàu không?~3~通过|我 wǒ/通过 tōng guò/考试 kǎo shì/了 le/！~Tôi thi đỗ rồi!~1~经过|我 wǒ/每天 měi tiān/都 dōu/经过 jīng guò/这 zhè/家 jiā/商店 shāng diàn/。~Ngày nào tôi cũng đi ngang cửa hàng này.~3~通过
遇到 见面|遇到 là tình cờ gặp, hoặc gặp vấn đề, khó khăn. 见面 là gặp mặt, thường có hẹn, và không có tân ngữ theo sau.|我 wǒ/遇到 yù dào/了 le/一个 yí ge/问题 wèn tí/。~Tôi gặp một vấn đề.~1~见面|我 wǒ/在 zài/路上 lù shang/遇到 yù dào/了 le/老师 lǎo shī/。~Trên đường tôi gặp thầy giáo.~3~见面|我们 wǒ men/在 zài/哪儿 nǎr/见面 jiàn miàn/？~Mình gặp ở đâu?~3~|我 wǒ/昨天 zuó tiān/跟 gēn/他 tā/见面 jiàn miàn/了 le/。~Hôm qua tôi gặp anh ấy.~4~
突然 忽然|Cả hai là "bỗng nhiên". 突然 còn là tính từ: việc này rất đột ngột là 很突然. 忽然 chỉ là phó từ, không có 很 đứng trước.|家里 jiā li/突然 tū rán/没 méi/电 diàn/了 le/。~Nhà tự nhiên mất điện.~1~|天 tiān/忽然 hū rán/黑 hēi/了 le/。~Trời bỗng tối sầm.~1~|他 tā/突然 tū rán/不 bù/说话 shuō huà/了 le/。~Anh ấy đột nhiên im lặng.~1~
马上 赶快|马上 là ngay lập tức, báo việc sắp làm hoặc sắp xảy ra. 赶快 là nhanh lên, giục người ta hoặc tự giục mình.|飞机 fēi jī/马上 mǎ shàng/要 yào/降落 jiàng luò/了 le/。~Máy bay sắp hạ cánh.~1~赶快|赶快 gǎn kuài/起床 qǐ chuáng/，/要 yào/迟到 chí dào/了 le/！~Dậy mau, sắp trễ rồi!~0~|别 bié/着急 zháo jí/，/我 wǒ/马上 mǎ shàng/来 lái/。~Đừng sốt ruột, tôi tới ngay.~4~赶快
终于 最后 后来|终于 là "cuối cùng cũng", mong mãi mới được. 最后 là cuối cùng về thứ tự. 后来 là "về sau" khi kể chuyện.|我 wǒ/终于 zhōng yú/买到 mǎi dào/票 piào/了 le/。~Cuối cùng tôi cũng mua được vé.~1~|这 zhè/是 shì/最后 zuì hòu/一个 yí ge/问题 wèn tí/。~Đây là câu hỏi cuối cùng.~2~终于 后来|最后 zuì hòu/，/谢谢 xiè xie/大家 dà jiā/。~Cuối cùng, xin cảm ơn mọi người.~0~终于 后来|我 wǒ/本来 běn lái/想 xiǎng/去 qù/，/后来 hòu lái/病 bìng/了 le/。~Tôi vốn định đi, sau lại ốm.~5~终于
几乎 差点儿 差不多|几乎 là "hầu như". 差点儿 là "suýt nữa": suýt xảy ra mà chưa. 差不多 là xấp xỉ, gần như nhau.|他 tā/差点儿 chà diǎnr/迟到 chí dào/。~Anh ấy suýt đi trễ.~1~差不多|我 wǒ/几乎 jī hū/每天 měi tiān/都 dōu/喝 hē/咖啡 kā fēi/。~Hầu như ngày nào tôi cũng uống cà phê.~1~差点儿|我们 wǒ men/的 de/年龄 nián líng/差不多 chà bu duō/。~Tuổi chúng tôi xấp xỉ nhau.~3~差点儿 几乎|几乎 jī hū/没有人 méi yǒu rén/知道 zhī dao/。~Hầu như không ai biết.~0~差点儿
参加 加入|参加 là tham gia một hoạt động: họp, thi, tiệc. 加入 là gia nhập, trở thành người của một tổ chức.|我 wǒ/想 xiǎng/参加 cān jiā/这个 zhè ge/比赛 bǐ sài/。~Tôi muốn tham gia cuộc thi này.~2~加入|他 tā/去年 qù nián/加入 jiā rù/了 le/球队 qiú duì/。~Năm ngoái anh ấy gia nhập đội bóng.~2~|欢迎 huān yíng/加入 jiā rù/我们 wǒ men/公司 gōng sī/！~Chào mừng gia nhập công ty chúng tôi!~1~参加|你 nǐ/参加 cān jiā/同学 tóng xué/聚会 jù huì/吗 ma/？~Bạn có dự họp lớp không?~1~加入
关于 对于|关于 là "về", nêu nội dung, làm được định ngữ: sách về văn hoá. 对于 là "đối với", nêu thái độ với một đối tượng.|这 zhè/是 shì/关于 guān yú/中国 zhōng guó/文化 wén huà/的 de/书 shū/。~Đây là sách về văn hoá Trung Quốc.~2~对于|对于 duì yú/孩子 hái zi/，/要 yào/有 yǒu/耐心 nài xīn/。~Với trẻ con phải kiên nhẫn.~0~关于|你 nǐ/听 tīng/过 guo/关于 guān yú/月亮 yuè liang/的 de/故事 gù shi/吗 ma/？~Bạn nghe chuyện về mặt trăng chưa?~3~对于|对于 duì yú/我 wǒ/来 lái/说 shuō/，/家 jiā/最 zuì/重要 zhòng yào/。~Với tôi, gia đình quan trọng nhất.~0~关于
方法 办法|方法 là phương pháp, cách làm có bài bản: phương pháp học. 办法 là cách giải quyết một việc. Hết cách là 没办法.|你 nǐ/有 yǒu/什么 shén me/学习 xué xí/方法 fāng fǎ/？~Bạn có cách học nào?~4~办法|有 yǒu/没 méi/有 yǒu/更 gèng/简单 jiǎn dān/的 de/办法 bàn fǎ/？~Có cách nào đơn giản hơn không?~6~|我 wǒ/想 xiǎng/到 dào/一个 yí ge/办法 bàn fǎ/。~Tôi nghĩ ra một cách.~4~
收到 接受|收到 là đã nhận được đồ vật, tin nhắn. 接受 là chấp nhận: lời khuyên, kết quả, lời xin lỗi.|我 wǒ/收到 shōu dào/了 le/他 tā/的 de/回信 huí xìn/。~Tôi nhận được thư trả lời của anh ấy.~1~接受|我 wǒ/接受 jiē shòu/你 nǐ/的 de/建议 jiàn yì/。~Tôi nhận lời khuyên của bạn.~1~|请 qǐng/接受 jiē shòu/我 wǒ/的 de/道歉 dào qiàn/。~Xin nhận lời xin lỗi của tôi.~1~收到|你 nǐ/收到 shōu dào/电子邮件 diàn zǐ yóu jiàn/了 le/吗 ma/？~Bạn nhận được email chưa?~1~接受
同意 答应|同意 là đồng ý với ý kiến, cách nghĩ. 答应 là nhận lời làm một việc người ta nhờ hoặc mời.|我 wǒ/同意 tóng yì/你 nǐ/的 de/看法 kàn fǎ/。~Tôi đồng ý với ý kiến của bạn.~1~答应|他 tā/答应 dā ying/来 lái/参加 cān jiā/聚会 jù huì/。~Anh ấy nhận lời đến dự tiệc.~1~|我 wǒ/同意 tóng yì/您 nín/的 de/意见 yì jiàn/。~Em đồng ý với ý kiến của sếp.~1~答应
一般 平时 普通|一般 là thường thì, hoặc "bình thường thôi". 平时 là ngày thường, lúc không có gì đặc biệt. 普通 là tính từ: bình thường, không nổi bật.|我 wǒ/只是 zhǐ shì/一个 yí ge/普通 pǔ tōng/人 rén/。~Tôi chỉ là một người bình thường.~3~平时|这 zhè/家 jiā/店 diàn/的 de/菜 cài/很 hěn/一般 yì bān/。~Món ở quán này bình thường thôi.~6~平时|你 nǐ/平时 píng shí/几 jǐ/点 diǎn/起床 qǐ chuáng/？~Ngày thường bạn mấy giờ dậy?~1~普通|他 tā/穿 chuān/着 zhe/一 yí/件 jiàn/普通 pǔ tōng/的 de/衬衫 chèn shān/。~Anh ấy mặc một chiếc áo sơ mi bình thường.~5~平时
有名 著名|Cả hai là nổi tiếng. 有名 dùng hằng ngày. 著名 trang trọng hơn, hay đứng trước danh từ: 著名的医生.|越南 yuè nán/的 de/咖啡 kā fēi/很 hěn/有名 yǒu míng/。~Cà phê của Việt Nam rất nổi tiếng.~4~|他 tā/是 shì/著名 zhù míng/的 de/医生 yī shēng/。~Ông ấy là bác sĩ nổi tiếng.~2~|这里 zhè lǐ/什么 shén me/菜 cài/最 zuì/有名 yǒu míng/？~Ở đây món gì nổi tiếng nhất?~4~
经验 经历|经验 là kinh nghiệm, điều rút ra được. 经历 là chuyện đã trải qua, cũng làm được động từ.|你 nǐ/有 yǒu/工作 gōng zuò/经验 jīng yàn/吗 ma/？~Bạn có kinh nghiệm làm việc không?~3~|他 tā/经历 jīng lì/过 guo/很多 hěn duō/困难 kùn nan/。~Anh ấy từng trải qua nhiều khó khăn.~1~经验|他 tā/的 de/经验 jīng yàn/很 hěn/丰富 fēng fù/。~Anh ấy nhiều kinh nghiệm.~2~|这 zhè/是 shì/难 nán/忘 wàng/的 de/经历 jīng lì/。~Đây là trải nghiệm khó quên.~5~经验
自信 信心|自信 thường là tính từ: tự tin, nói được 很自信. 信心 là danh từ: lòng tin, đi với 有 và 没有.|她 tā/说 shuō/汉语 hàn yǔ/很 hěn/自信 zì xìn/。~Cô ấy nói tiếng Trung rất tự tin.~4~信心|我 wǒ/对 duì/你 nǐ/有 yǒu/信心 xìn xīn/。~Tôi có lòng tin ở bạn.~4~自信|你 nǐ/要 yào/自信 zì xìn/一点儿 yì diǎnr/。~Bạn phải tự tin một chút.~2~信心|大家 dà jiā/对 duì/公司 gōng sī/很 hěn/有 yǒu/信心 xìn xīn/。~Mọi người rất tin tưởng công ty.~5~自信
正确 准确|正确 là đúng, không sai. 准确 là chính xác, không lệch: con số, thời gian, phát âm.|你 nǐ/的 de/发音 fā yīn/很 hěn/准确 zhǔn què/。~Phát âm của bạn rất chính xác.~4~|准确 zhǔn què/的 de/时间 shí jiān/是 shì/几 jǐ/点 diǎn/？~Giờ chính xác là mấy giờ?~0~|你 nǐ/的 de/想法 xiǎng fǎ/是 shì/正确 zhèng què/的 de/。~Suy nghĩ của bạn là đúng.~4~准确|哪个 nǎ ge/是 shì/正确 zhèng què/的 de/？~Cái nào là đúng?~2~
准时 按时 及时|准时 là đúng giờ, không sớm không muộn. 按时 là đúng hạn đã định. 及时 là kịp thời, đúng lúc đang cần.|他 tā/没 méi/按时 àn shí/交 jiāo/作业 zuò yè/。~Cậu ấy không nộp bài đúng hạn.~2~|他 tā/及时 jí shí/叫 jiào/了 le/医生 yī shēng/。~Anh ấy đã kịp thời gọi bác sĩ.~1~准时 按时|火车 huǒ chē/很 hěn/准时 zhǔn shí/。~Tàu rất đúng giờ.~2~按时|有 yǒu/问题 wèn tí/要 yào/及时 jí shí/说 shuō/。~Có vấn đề phải nói ngay.~3~准时 按时
左右 大概|Cả hai là "khoảng". 左右 đứng sau con số. 大概 đứng trước con số hoặc động từ.|十 shí/分钟 fēn zhōng/左右 zuǒ yòu/就 jiù/到 dào/。~Khoảng mười phút là tới.~2~大概|大概 dà gài/什么时候 shén me shí hou/发货 fā huò/？~Khoảng khi nào thì gửi hàng?~0~左右|他 tā/三十 sān shí/岁 suì/左右 zuǒ yòu/。~Anh ấy khoảng ba mươi tuổi.~3~大概|您 nín/大概 dà gài/需要 xū yào/多少 duō shao/件 jiàn/？~Anh/chị cần khoảng bao nhiêu chiếc?~1~左右
讨论 商量 交流|讨论 là thảo luận một vấn đề để làm rõ. 商量 là bàn với nhau để đi tới quyết định. 交流 là trao đổi thông tin, tình cảm, kinh nghiệm qua lại.|我们 wǒ men/用 yòng/汉语 hàn yǔ/交流 jiāo liú/。~Chúng tôi trao đổi bằng tiếng Trung.~3~|价格 jià gé/我 wǒ/要 yào/跟 gēn/经理 jīng lǐ/商量 shāng liang/一下 yí xià/。~Giá thì tôi phải bàn với giám đốc.~5~交流|今天 jīn tiān/主要 zhǔ yào/讨论 tǎo lùn/两 liǎng/个 ge/问题 wèn tí/。~Hôm nay chủ yếu bàn hai vấn đề.~2~|父母 fù mǔ/要 yào/多 duō/跟 gēn/孩子 hái zi/交流 jiāo liú/。~Cha mẹ nên trò chuyện nhiều với con.~5~讨论
意见 看法 建议|意见 là ý kiến, có khi là lời phàn nàn: 有意见. 看法 là cách nhìn. 建议 là lời đề nghị nên làm gì, và làm được động từ.|我 wǒ/建议 jiàn yì/你 nǐ/休息 xiū xi/一下 yí xià/。~Tôi khuyên bạn nghỉ chút.~1~意见 看法|我 wǒ/没有 méi yǒu/任何 rèn hé/意见 yì jiàn/。~Tôi không có ý kiến gì.~3~|每 měi/个 gè/人 rén/看法 kàn fǎ/不同 bù tóng/。~Mỗi người nhìn nhận một khác.~3~|我 wǒ/接受 jiē shòu/你 nǐ/的 de/建议 jiàn yì/。~Tôi nhận lời khuyên của bạn.~4~
完全 全部|完全 là hoàn toàn, nói về mức độ. 全部 là toàn bộ, nói về số lượng.|我 wǒ/完全 wán quán/不 bù/懂 dǒng/。~Tôi hoàn toàn không hiểu.~1~全部|这 zhè/是 shì/我 wǒ/全部 quán bù/的 de/钱 qián/。~Đây là toàn bộ tiền của tôi.~3~完全|问题 wèn tí/全部 quán bù/解决 jiě jué/了 le/。~Vấn đề giải quyết hết rồi.~1~|我 wǒ/完全 wán quán/同意 tóng yì/。~Tôi hoàn toàn đồng ý.~1~全部
只好 不得不 只能|只好 là đành phải, vì không còn cách nào khác. 不得不 mạnh hơn: buộc phải, dù không muốn. 只能 là chỉ có thể, nói về giới hạn.|我 wǒ/只能 zhǐ néng/听懂 tīng dǒng/一部分 yí bù fen/。~Tôi chỉ nghe hiểu được một phần.~1~只好 不得不|下雨 xià yǔ/了 le/，/只好 zhǐ hǎo/在 zài/家 jiā/。~Trời mưa, đành ở nhà.~3~|他 tā/不得不 bù dé bù/加班 jiā bān/。~Anh ấy buộc phải tăng ca.~1~|他 tā/没 méi/带 dài/钱 qián/，/只好 zhǐ hǎo/借 jiè/。~Anh ấy không mang tiền, đành đi mượn.~5~
减少 降低|减少 là giảm số lượng: số lần, số người, áp lực. 降低 là hạ mức độ: giá, nhiệt độ, chất lượng.|温度 wēn dù/降低 jiàng dī/了 le/。~Nhiệt độ giảm rồi.~1~减少|顾客 gù kè/减少 jiǎn shǎo/了 le/。~Khách giảm rồi.~1~降低|不能 bù néng/降低 jiàng dī/质量 zhì liàng/。~Không được giảm chất lượng.~1~减少|运动 yùn dòng/可以 kě yǐ/减少 jiǎn shǎo/压力 yā lì/。~Vận động giúp giảm áp lực.~2~
结果 效果|结果 là kết quả cuối cùng của một việc. 效果 là hiệu quả, tác dụng mang lại: thuốc, quảng cáo.|这个 zhè ge/药 yào/没有 méi yǒu/效果 xiào guǒ/。~Thuốc này không có tác dụng.~3~结果|他 tā/对 duì/结果 jié guǒ/很 hěn/失望 shī wàng/。~Anh ấy thất vọng về kết quả.~2~|调查 diào chá/结果 jié guǒ/出来 chū lái/了 le/。~Có kết quả khảo sát rồi.~1~效果|广告 guǎng gào/的 de/效果 xiào guǒ/不错 bú cuò/。~Hiệu quả quảng cáo khá tốt.~2~结果
作用 影响|作用 là tác dụng, vai trò. 影响 là ảnh hưởng, làm được động từ.|天气 tiān qì/影响 yǐng xiǎng/了 le/比赛 bǐ sài/。~Thời tiết đã ảnh hưởng trận đấu.~1~作用|这个 zhè ge/药 yào/作用 zuò yòng/不 bú/大 dà/。~Thuốc này tác dụng không lớn.~2~|音乐 yīn yuè/会 huì/影响 yǐng xiǎng/心情 xīn qíng/。~Âm nhạc ảnh hưởng tới tâm trạng.~2~作用|老师 lǎo shī/的 de/作用 zuò yòng/很 hěn/重要 zhòng yào/。~Vai trò của giáo viên rất quan trọng.~2~
不 没|不 phủ định ý muốn, thói quen, hiện tại và tương lai. 没 phủ định việc đã xảy ra, và luôn đi với 有.|你 nǐ/昨天 zuó tiān/为什么 wèi shén me/没 méi/来 lái/？~Hôm qua vì sao bạn không đến?~3~|他 tā/只 zhǐ/喝 hē/水 shuǐ/，/不 bù/喝酒 hē jiǔ/。~Anh ấy chỉ uống nước, không uống rượu.~5~|我 wǒ/没 méi/带 dài/伞 sǎn/，/怎么办 zěn me bàn/？~Tôi không mang ô, làm sao đây?~1~不|我 wǒ/不 bù/想 xiǎng/干 gàn/了 le/。~Tôi không muốn làm nữa.~1~没
每 各|每 nhấn mạnh từng cái như nhau, hay đi với 都. 各 nhấn mạnh các cái khác nhau.|各 gè/国 guó/的 de/习惯 xí guàn/不同 bù tóng/。~Tập quán mỗi nước mỗi khác.~0~|我 wǒ/每 měi/个 gè/周末 zhōu mò/都 dōu/打扫 dǎ sǎo/。~Cuối tuần nào tôi cũng dọn dẹp.~1~各|各 gè/位 wèi/，/早上 zǎo shang/好 hǎo/！~Chào buổi sáng các vị!~0~每|这 zhè/种 zhǒng/药 yào/每 měi/次 cì/吃 chī/两 liǎng/片 piàn/。~Thuốc này mỗi lần uống hai viên.~3~各
总是 老是 一直|总是 là lúc nào cũng. 老是 cũng vậy nhưng thường có ý chê, phàn nàn. 一直 là liên tục không ngừng, hoặc suốt từ trước tới giờ.|孩子 hái zi/晚上 wǎn shang/一直 yì zhí/咳嗽 ké sou/。~Đứa bé ho suốt đêm.~2~|她 tā/总是 zǒng shì/笑着 xiào zhe/说话 shuō huà/。~Cô ấy luôn cười khi nói chuyện.~1~|你 nǐ/怎么 zěn me/老是 lǎo shi/迟到 chí dào/？~Sao bạn cứ đi trễ thế?~2~|他 tā/一直 yì zhí/没 méi/回 huí/我 wǒ/的 de/电话 diàn huà/。~Anh ấy mãi không gọi lại cho tôi.~1~
送 寄|送 là tặng, đưa tận tay, hoặc tiễn. 寄 là gửi qua bưu điện, chuyển phát.|寄 jì/到 dào/北京 běi jīng/要 yào/几 jǐ/天 tiān/？~Gửi đến Bắc Kinh mất mấy ngày?~0~|我 wǒ/送 sòng/她 tā/一 yì/盒 hé/巧克力 qiǎo kè lì/。~Tôi tặng cô ấy một hộp sô cô la.~1~|我 wǒ/去 qù/邮局 yóu jú/寄 jì/东西 dōng xi/。~Tôi ra bưu điện gửi đồ.~3~送|这 zhè/是 shì/送 sòng/给 gěi/你 nǐ/的 de/礼物 lǐ wù/。~Đây là quà tặng bạn.~2~
穿 戴|穿 là mặc quần áo, đi giày. 戴 là đeo, đội những thứ gắn thêm lên người: mũ, kính, đồng hồ, khăn.|你 nǐ/戴 dài/这个 zhè ge/手表 shǒu biǎo/很 hěn/好看 hǎo kàn/。~Bạn đeo đồng hồ này đẹp lắm.~1~穿|你 nǐ/穿 chuān/白 bái/衬衫 chèn shān/很 hěn/好看 hǎo kàn/。~Bạn mặc sơ mi trắng rất đẹp.~1~戴|太阳 tài yáng/很 hěn/大 dà/，/戴 dài/帽子 mào zi/吧 ba/。~Nắng to, đội mũ đi.~4~穿|外面 wài miàn/冷 lěng/，/穿 chuān/上 shàng/大衣 dà yī/。~Ngoài trời lạnh, mặc áo khoác vào.~3~戴
坐 骑|坐 là đi xe, tàu, máy bay kiểu ngồi bên trong. 骑 là cưỡi, ngồi vắt hai chân: xe đạp, xe máy, ngựa.|我 wǒ/骑 qí/自行车 zì xíng chē/上班 shàng bān/。~Tôi đi xe đạp đi làm.~1~坐|我们 wǒ men/坐 zuò/火车 huǒ chē/去 qù/北京 běi jīng/。~Chúng tôi đi tàu hoả đến Bắc Kinh.~1~骑|你 nǐ/会 huì/骑 qí/马 mǎ/吗 ma/？~Bạn biết cưỡi ngựa không?~2~坐|我 wǒ/坐 zuò/公交车 gōng jiāo chē/去 qù/学校 xué xiào/。~Tôi đi xe buýt đến trường.~1~骑
拿 带|拿 là cầm, lấy bằng tay. 带 là mang theo bên mình, hoặc dẫn ai đi.|我 wǒ/没 méi/带 dài/伞 sǎn/，/怎么办 zěn me bàn/？~Tôi không mang ô, làm sao đây?~2~|你 nǐ/手里 shǒu li/拿 ná/的 de/是 shì/什么 shén me/？~Bạn cầm gì trong tay đấy?~2~带|帮 bāng/我 wǒ/拿 ná/一下 yí xià/行李箱 xíng li xiāng/。~Cầm giúp tôi cái va li.~2~|他 tā/再次 zài cì/忘 wàng/了 le/带 dài/钥匙 yào shi/。~Anh ấy lại quên mang chìa khoá.~4~
适合 合适|Nghĩa giống nhau, khác ngữ pháp. 适合 là động từ, có tân ngữ theo sau: 适合你. 合适 là tính từ, đứng cuối câu hoặc sau 很.|这 zhè/件 jiàn/衣服 yī fu/很 hěn/适合 shì hé/你 nǐ/。~Bộ này rất hợp với bạn.~4~合适|这个 zhè ge/时间 shí jiān/合适 hé shì/吗 ma/？~Giờ này có tiện không?~2~适合|这 zhè/本 běn/书 shū/适合 shì hé/孩子 hái zi/看 kàn/。~Cuốn sách này hợp cho trẻ con đọc.~3~合适|不 bù/合适 hé shì/可以 kě yǐ/退 tuì/吗 ma/？~Không vừa thì trả lại được không?~1~适合
发现 发生|发现 là phát hiện ra, có người làm chủ ngữ. 发生 là xảy ra, chủ ngữ là sự việc.|我 wǒ/发现 fā xiàn/了 le/一个 yí ge/问题 wèn tí/。~Tôi phát hiện một vấn đề.~1~发生|这 zhè/是 shì/昨天 zuó tiān/发生 fā shēng/的 de/。~Chuyện này xảy ra hôm qua.~3~|你 nǐ/什么 shén me/时候 shí hou/发现 fā xiàn/的 de/？~Bạn phát hiện khi nào?~3~发生|故事 gù shi/发生 fā shēng/在 zài/南方 nán fāng/。~Câu chuyện xảy ra ở miền Nam.~1~发现
保护 保证|保护 là bảo vệ, giữ cho khỏi bị hại. 保证 là bảo đảm, cam kết làm được.|我们 wǒ men/要 yào/保护 bǎo hù/环境 huán jìng/。~Chúng ta phải bảo vệ môi trường.~2~保证|我 wǒ/保证 bǎo zhèng/不 bú/告诉 gào su/别人 bié rén/。~Tôi hứa không kể với ai.~1~保护|我 wǒ/保证 bǎo zhèng/完成 wán chéng/。~Tôi đảm bảo làm xong.~1~保护|我们 wǒ men/要 yào/保护 bǎo hù/动物 dòng wù/。~Chúng ta phải bảo vệ động vật.~2~保证
千万 一定|Cả hai dùng để dặn. 千万 mạnh hơn, hay đi với 别 và 不要, chỉ dặn người khác. 一定 dùng được cho cả lời hứa của mình.|下次 xià cì/我 wǒ/一定 yí dìng/注意 zhù yì/。~Lần sau em nhất định chú ý.~2~千万|千万 qiān wàn/别 bié/忘 wàng/了 le/！~Nhất định đừng quên!~0~|你 nǐ/千万 qiān wàn/别 bié/告诉 gào su/他 tā/。~Bạn tuyệt đối đừng nói với anh ấy.~1~
离 从|离 đo khoảng cách giữa hai nơi, hai thời điểm. 从 là từ, nêu điểm bắt đầu, hay đi với 到.|公司 gōng sī/离 lí/地铁站 dì tiě zhàn/很 hěn/近 jìn/。~Công ty rất gần ga tàu điện.~1~从|从 cóng/这儿 zhèr/到 dào/机场 jī chǎng/多 duō/远 yuǎn/？~Từ đây đến sân bay bao xa?~0~离|离 lí/开会 kāi huì/还 hái/有 yǒu/十 shí/分钟 fēn zhōng/。~Còn mười phút nữa là họp.~0~从|我 wǒ/从 cóng/明天 míng tiān/开始 kāi shǐ/休假 xiū jià/。~Tôi nghỉ phép từ ngày mai.~1~离
往 向|Cả hai chỉ hướng đi. 往 chỉ nói về nơi chốn, phương hướng. 向 còn đi với người: xin lỗi ai, hỏi thăm ai.|我 wǒ/应该 yīng gāi/向 xiàng/大家 dà jiā/道歉 dào qiàn/。~Tôi nên xin lỗi mọi người.~2~往|请 qǐng/代 dài/我 wǒ/向 xiàng/您 nín/父母 fù mǔ/问好 wèn hǎo/。~Cho tôi gửi lời hỏi thăm bố mẹ anh chị ạ.~3~往|到 dào/十字路口 shí zì lù kǒu/往 wǎng/右 yòu/转 zhuǎn/。~Đến ngã tư thì rẽ phải.~2~|他 tā/向 xiàng/观众 guān zhòng/问 wèn/好 hǎo/。~Anh ấy chào khán giả.~1~往
使 让|Cả hai là "khiến, làm cho". 让 dùng nhiều khi nói, còn có nghĩa là bảo, cho phép ai làm gì. 使 là văn viết, không dùng để sai bảo.|我 wǒ/让 ràng/他 tā/给 gěi/您 nín/回 huí/电话 diàn huà/。~Tôi sẽ bảo anh ấy gọi lại cho anh/chị.~1~使|老师 lǎo shī/让 ràng/我们 wǒ men/写 xiě/两 liǎng/篇 piān/。~Cô bảo chúng tôi viết hai bài.~1~使|这 zhè/件 jiàn/事 shì/使 shǐ/我 wǒ/很 hěn/高兴 gāo xìng/。~Việc này khiến tôi rất vui.~3~|音乐 yīn yuè/使 shǐ/人 rén/快乐 kuài lè/。~Âm nhạc khiến người ta vui vẻ.~1~
虽然 即使|虽然 là tuy, nói việc có thật. 即使 là dù cho, nêu việc giả định, và đi cặp với 也.|虽然 suī rán/贵 guì/，/但是 dàn shì/很 hěn/好 hǎo/。~Tuy đắt nhưng rất tốt.~0~即使|即使 jí shǐ/下雨 xià yǔ/，/我 wǒ/也 yě/去 qù/。~Cho dù mưa tôi cũng đi.~0~虽然|虽然 suī rán/下雨 xià yǔ/，/但是 dàn shì/不 bù/冷 lěng/。~Tuy trời mưa nhưng không lạnh.~0~即使|即使 jí shǐ/失败 shī bài/，/也 yě/不 bú/要 yào/后悔 hòu huǐ/。~Cho dù thất bại cũng đừng hối hận.~0~虽然
只要 只有|只要 là chỉ cần, điều kiện đủ, đi với 就. 只有 là chỉ có, điều kiện bắt buộc, đi với 才.|只要 zhǐ yào/努力 nǔ lì/，/就 jiù/能 néng/学 xué/会 huì/。~Chỉ cần cố gắng là học được.~0~只有|只要 zhǐ yào/你 nǐ/来 lái/，/我 wǒ/就 jiù/高兴 gāo xìng/。~Chỉ cần bạn đến là tôi vui.~0~只有|今天 jīn tiān/只有 zhǐ yǒu/我 wǒ/一 yí/个 ge/人 rén/在 zài/家 jiā/。~Hôm nay chỉ có mình tôi ở nhà.~1~只要|我 wǒ/没有 méi yǒu/哥哥 gē ge/，/只有 zhǐ yǒu/两 liǎng/个 gè/姐姐 jiě jie/。~Mình không có anh trai, chỉ có hai chị gái.~4~只要
忘 丢|忘 là quên: quên việc, quên mang đồ. 丢 là làm mất, đánh rơi.|我 wǒ/的 de/护照 hù zhào/丢 diū/了 le/。~Tôi bị mất hộ chiếu.~3~忘|别 bié/忘 wàng/了 le/给 gěi/我 wǒ/打电话 dǎ diàn huà/。~Đừng quên gọi cho tôi.~1~丢|登机牌 dēng jī pái/别 bié/丢 diū/了 le/。~Đừng làm mất thẻ lên máy bay.~2~|会议 huì yì/的 de/内容 nèi róng/我 wǒ/忘 wàng/了 le/。~Nội dung cuộc họp tôi quên rồi.~4~丢
容易 简单|容易 là dễ làm, dễ xảy ra. 简单 là đơn giản, không phức tạp.|天气 tiān qì/太 tài/热 rè/，/容易 róng yì/渴 kě/。~Trời nóng quá, dễ khát.~4~简单|请 qǐng/说 shuō/得 de/简单 jiǎn dān/一点儿 yì diǎnr/。~Xin nói đơn giản hơn một chút.~3~容易|说起来 shuō qǐ lái/容易 róng yì/，/做起来 zuò qǐ lái/难 nán/。~Nói thì dễ, làm thì khó.~1~|学外语 xué wài yǔ/不 bù/容易 róng yì/。~Học ngoại ngữ không dễ.~2~
希望 愿意|希望 là mong, hi vọng một điều xảy ra. 愿意 là bằng lòng, sẵn lòng làm.|你 nǐ/愿意 yuàn yì/帮 bāng/我 wǒ/吗 ma/？~Bạn có sẵn lòng giúp tôi không?~1~希望|我 wǒ/希望 xī wàng/明天 míng tiān/不 bú/下雨 xià yǔ/。~Tôi mong mai không mưa.~1~愿意|希望 xī wàng/我们 wǒ men/合作 hé zuò/愉快 yú kuài/！~Mong chúng ta hợp tác vui vẻ!~0~愿意|他 tā/不 bú/愿意 yuàn yì/去 qù/。~Anh ấy không muốn đi.~2~
回来 回去|回来 là về phía người nói đang đứng. 回去 là về, rời khỏi chỗ người nói đang đứng.|妈妈 mā ma/，/我 wǒ/回来 huí lai/了 le/！~Mẹ ơi, con về rồi!~3~|太 tài/晚 wǎn/了 le/，/我 wǒ/要 yào/回去 huí qù/了 le/。~Muộn quá rồi, tôi phải về đây.~6~回来|直到 zhí dào/晚上 wǎn shang/他 tā/才 cái/回来 huí lái/。~Mãi đến tối anh ấy mới về.~4~|吃 chī/饱 bǎo/了 le/，/我们 wǒ men/回去 huí qù/上班 shàng bān/吧 ba/。~No rồi, mình về làm việc thôi.~5~回来
习惯 适应|习惯 là quen, thành nếp, và làm được danh từ: thói quen. 适应 là thích nghi dần với hoàn cảnh mới.|我 wǒ/养成 yǎng chéng/了 le/早起 zǎo qǐ/的 de/习惯 xí guàn/。~Tôi tạo được thói quen dậy sớm.~5~适应|新 xīn/同事 tóng shì/适应 shì yìng/得 de/很 hěn/快 kuài/。~Đồng nghiệp mới thích nghi rất nhanh.~2~|他 tā/习惯 xí guàn/早晨 zǎo chén/跑步 pǎo bù/。~Anh ấy quen chạy bộ sáng sớm.~1~适应|谢谢 xiè xie/您 nín/，/我 wǒ/会 huì/很 hěn/快 kuài/适应 shì yìng/的 de/。~Cảm ơn anh/chị, tôi sẽ sớm quen thôi.~7~
完成 结束|完成 là hoàn thành, làm xong phần việc. 结束 là kết thúc, hết giờ: cuộc họp, trận đấu.|会议 huì yì/结束 jié shù/了 le/。~Cuộc họp kết thúc rồi.~1~完成|我 wǒ/终于 zhōng yú/完成 wán chéng/作业 zuò yè/了 le/！~Cuối cùng tôi cũng làm xong bài!~2~结束|比赛 bǐ sài/几 jǐ/点 diǎn/结束 jié shù/？~Trận đấu mấy giờ kết thúc?~3~完成|请 qǐng/在 zài/三 sān/天 tiān/以内 yǐ nèi/完成 wán chéng/。~Hãy hoàn thành trong vòng ba ngày.~5~
打算 计划 决定|打算 là dự định, nói nhẹ nhàng. 计划 là kế hoạch, có các bước cụ thể. 决定 là quyết định, đã chọn xong.|家人 jiā rén/都 dōu/支持 zhī chí/他 tā/的 de/决定 jué dìng/。~Cả nhà đều ủng hộ quyết định của anh ấy.~5~|我 wǒ/现在 xiàn zài/还 hái/不 bù/能 néng/决定 jué dìng/。~Bây giờ tôi chưa quyết được.~5~打算 计划|这个 zhè ge/计划 jì huà/先 xiān/暂停 zàn tíng/。~Kế hoạch này tạm dừng đã.~1~决定 打算|日期 rì qī/还 hái/没有 méi yǒu/决定 jué dìng/。~Ngày vẫn chưa quyết định.~3~打算
继续 接着|继续 là tiếp tục việc đang làm. 接着 là tiếp liền sau, hay dùng khi kể việc nọ nối việc kia.|先 xiān/洗澡 xǐ zǎo/，/接着 jiē zhe/吃 chī/早饭 zǎo fàn/。~Tắm trước, rồi ăn sáng.~3~继续|继续 jì xù/努力 nǔ lì/！~Cố gắng tiếp nhé!~0~|他 tā/唱 chàng/完 wán/歌 gē/，/接着 jiē zhe/跳舞 tiào wǔ/。~Anh ấy hát xong thì nhảy tiếp.~5~|雨 yǔ/还 hái/在 zài/继续 jì xù/下 xià/。~Mưa vẫn tiếp tục rơi.~3~
互相 一起|互相 là qua lại lẫn nhau. 一起 là cùng nhau làm một việc.|朋友 péng you/要 yào/互相 hù xiāng/理解 lǐ jiě/。~Bạn bè phải hiểu nhau.~2~一起|我 wǒ/和 hé/邻居 lín jū/一起 yì qǐ/吃饭 chī fàn/。~Tôi ăn cơm cùng hàng xóm.~3~互相|他们 tā men/互相 hù xiāng/尊重 zūn zhòng/。~Họ tôn trọng lẫn nhau.~1~一起|来 lái/，/大家 dà jiā/一起 yì qǐ/干杯 gān bēi/！~Nào, mọi người cùng cạn ly!~3~互相
严重 厉害|严重 là nghiêm trọng, chỉ nói việc xấu. 厉害 là dữ dội, hoặc khen ai đó giỏi.|他 tā/打球 dǎ qiú/很 hěn/厉害 lì hai/。~Anh ấy chơi bóng rất cừ.~3~严重|这里 zhè lǐ/污染 wū rǎn/很 hěn/严重 yán zhòng/。~Ở đây ô nhiễm nặng.~3~|你 nǐ/也 yě/太 tài/厉害 lì hai/了 le/吧 ba/！~Bạn giỏi quá đi mất!~3~严重|大夫 dài fu/，/我 wǒ/的 de/病 bìng/严重 yán zhòng/吗 ma/？~Bác sĩ ơi, bệnh của tôi có nặng không ạ?~5~
打扫 收拾 整理|打扫 là quét dọn cho sạch. 收拾 là dọn gọn đồ bừa bộn, xếp hành lý. 整理 là sắp xếp cho có thứ tự: tài liệu, ghi chép.|行李 xíng li/收拾 shōu shi/好 hǎo/了 le/。~Hành lý xếp xong rồi.~1~打扫|我 wǒ/在 zài/整理 zhěng lǐ/材料 cái liào/。~Tôi đang sắp xếp tài liệu.~2~打扫|吃 chī/完 wán/饭 fàn/他 tā/收拾 shōu shi/桌子 zhuō zi/。~Ăn xong anh ấy dọn bàn.~4~|我 wǒ/每 měi/个 gè/周末 zhōu mò/都 dōu/打扫 dǎ sǎo/。~Cuối tuần nào tôi cũng dọn dẹp.~5~
安静 冷静|安静 là yên tĩnh, không ồn. 冷静 là bình tĩnh, không để cảm xúc lấn át.|我 wǒ/喜欢 xǐ huan/安静 ān jìng/的 de/地方 dì fang/。~Tôi thích chỗ yên tĩnh.~2~冷静|他 tā/遇到 yù dào/问题 wèn tí/很 hěn/冷静 lěng jìng/。~Gặp vấn đề anh ấy rất bình tĩnh.~4~安静|我 wǒ/家 jiā/周围 zhōu wéi/很 hěn/安静 ān jìng/。~Quanh nhà tôi rất yên tĩnh.~4~冷静|我 wǒ/需要 xū yào/冷静 lěng jìng/一下 yí xià/。~Tôi cần bình tĩnh lại.~2~
客气 礼貌|客气 là khách sáo, giữ ý: 别客气 là đừng khách sáo. 礼貌 là lễ phép, đi được với 有.|这 zhè/孩子 hái zi/真 zhēn/有 yǒu/礼貌 lǐ mào/。~Đứa bé này lễ phép thật.~4~客气|随便 suí biàn/吃 chī/，/别 bié/客气 kè qi/。~Ăn tự nhiên, đừng khách sáo.~4~礼貌|他 tā/对 duì/谁 shéi/都 dōu/很 hěn/有 yǒu/礼貌 lǐ mào/。~Với ai anh ấy cũng lễ phép.~6~客气|您 nín/多 duō/吃 chī/点儿 diǎnr/，/别 bié/客气 kè qi/。~Anh chị ăn nhiều vào, đừng khách sáo ạ.~6~礼貌
热情 激动|热情 là nhiệt tình, niềm nở. 激动 là xúc động, kích động.|出租车 chū zū chē/司机 sī jī/很 hěn/热情 rè qíng/。~Bác tài taxi rất nhiệt tình.~3~激动|他 tā/激动 jī dòng/得 de/说 shuō/不 bù/出 chū/话 huà/。~Anh ấy xúc động không nói nên lời.~1~热情|这里 zhè lǐ/的 de/人 rén/很 hěn/热情 rè qíng/。~Người ở đây rất nhiệt tình.~4~激动|别 bié/激动 jī dòng/，/慢慢 màn màn/说 shuō/。~Bình tĩnh, nói từ từ.~1~热情
舒服 轻松|舒服 là dễ chịu, thoải mái về cơ thể. 轻松 là nhẹ nhõm, không áp lực.|我 wǒ/身体 shēn tǐ/不 bù/舒服 shū fu/，/很 hěn/累 lèi/。~Mình không được khoẻ, mệt lắm.~3~轻松|考 kǎo/完 wán/试 shì/，/我 wǒ/轻松 qīng sōng/多 duō/了 le/。~Thi xong tôi nhẹ cả người.~5~|这 zhè/双 shuāng/皮鞋 pí xié/很 hěn/舒服 shū fu/。~Đôi giày da này rất êm.~4~轻松|这个 zhè ge/工作 gōng zuò/很 hěn/轻松 qīng sōng/。~Việc này nhẹ nhàng.~3~`;
