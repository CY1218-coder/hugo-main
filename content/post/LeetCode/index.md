+++
title = 'LeetCode'
date = 2026-11-14T10:10:00+08:00
draft = false
categories = ["算法"]
tags = []
+++

## 二分

### [33] 搜索旋转排序数组
```Java
/*
 * 整数数组 nums 按升序排列，数组中的值 互不相同 。
 * 在传递给函数之前，nums 在预先未知的某个下标 k（0 <= k < nums.length）上进行了 向左旋转，使数组变为 [nums[k],
 * nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]]（下标 从 0 开始计数）。
 * 例如， [0,1,2,4,5,6,7] 下标 3 上向左旋转后可能变为 [4,5,6,7,0,1,2] 。
 * 给你 旋转后 的数组 nums 和一个整数 target ，如果 nums 中存在这个目标值 target ，则返回它的下标，否则返回 -1 。
 * 你必须设计一个时间复杂度为 O(log n) 的算法解决此问题。
 * 
 * 示例 1：
 * 输入：nums = [4,5,6,7,0,1,2], target = 0
 * 输出：4
 * 
 * 示例 2：
 * 输入：nums = [4,5,6,7,0,1,2], target = 3
 * 输出：-1
 * 
 * 示例 3：
 * 输入：nums = [1], target = 0
 * 输出：-1
 * 
 * 提示：
 * 1 <= nums.length <= 5000
 * -10^4 <= nums[i] <= 10^4
 * nums 中的每个值都 独一无二
 * 题目数据保证 nums 在预先未知的某个下标上进行了旋转
 * -10^4 <= target <= 10^4
 */

class Solution {
    public int search(int[] nums, int target) {
        // 两次二分
        // 第一次 二分：找到两个区间(左和右)
        // 左区间：>=nums[0] 右区间：<nums[0]
        // 第二次 二分：判断 target 在哪个区间(左?右?) 进行二分查找
        int L = 0;
        int R = nums.length - 1;
        while (L < R) {
            int mid = L + R + 1 >> 1;
            if (nums[mid] >= nums[0])
                L = mid;
            else
                R = mid - 1;
        }
        // 此时R的位置是中间最大数
        if (target >= nums[0]) {
            L = 0;
        } else {
            L = R + 1;
            R = nums.length - 1;
        }
        while (L < R) {
            int mid = L + R >> 1;
            if (nums[mid] >= target)
                R = mid;
            else
                L = mid + 1;
        }
        return (target == nums[R]) ? R : -1;
    }
}
```

### [34] 在排序数组中查找元素的第一个和最后一个位置
```Java
/*
 * 给你一个按照非递减顺序排列的整数数组 nums，和一个目标值 target。请你找出给定目标值在数组中的开始位置和结束位置。
 * 如果数组中不存在目标值 target，返回 [-1, -1]。
 * 你必须设计并实现时间复杂度为 O(log n) 的算法解决此问题。
 * 
 * 示例 1：
 * 输入：nums = [5,7,7,8,8,10], target = 8
 * 输出：[3,4]
 * 
 * 示例 2：
 * 输入：nums = [5,7,7,8,8,10], target = 6
 * 输出：[-1,-1]
 * 
 * 示例 3：
 * 输入：nums = [], target = 0
 * 输出：[-1,-1]
 * 
 * 提示：
 * 0 <= nums.length <= 10^5
 * -10^9 <= nums[i] <= 10^9
 * nums 是一个非递减数组
 * -10^9 <= target <= 10^9
 */

class Solution {
    public int[] searchRange(int[] nums, int target) {
        int[] ans = new int[2];
        ans[0] = -1;
        ans[1] = -1;
        // 特判：数组中无元素
        if (nums.length == 0) {
            return ans;
        }
        // 二分左端点
        int L = 0;
        int R = nums.length - 1;
        while (L < R) {
            int mid = L + R >> 1;
            if (nums[mid] >= target)
                R = mid;
            else
                L = mid + 1;
        }
        // 特判：数组中不存在目标值
        if (nums[L] != target) {
            return ans;
        }
        ans[0] = L;
        // 二分右端点
        L = 0;
        R = nums.length - 1;
        while (L < R) {
            int mid = L + R + 1 >> 1;
            if (nums[mid] <= target)
                L = mid;
            else
                R = mid - 1;
        }
        ans[1] = L;
        return ans;
    }
}
```

### [69] x 的平方根
```Java
/*
 * 给你一个非负整数 x ，计算并返回 x 的 算术平方根 。
 * 由于返回类型是整数，结果只保留 整数部分 ，小数部分将被 舍去 。
 * 注意：不允许使用任何内置指数函数和算符，例如 pow(x, 0.5) 或者 x ** 0.5 。
 * 
 * 示例 1：
 * 输入：x = 4
 * 输出：2
 * 
 * 示例 2：
 * 输入：x = 8
 * 输出：2
 * 解释：8 的算术平方根是 2.82842..., 由于返回类型是整数，小数部分将被舍去。
 * 
 * 提示：
 * 0 <= x <= 2^31 - 1
 */

class Solution {
    public int mySqrt(int x) {
        // 二分：求<=x的最大值
        int l = 0, r = x;
        while (l < r) {
            int mid = (int) ((long) 1 + l + r >> 1);
            if ((long) mid * mid <= x)
                l = mid;
            else
                r = mid - 1;
        }
        return l;
    }
}
```

### [704] 二分查找
```Java
/*
 * 给定一个 n 个元素有序的（升序）整型数组 nums 和一个目标值 target  ，写一个函数搜索 nums 中的 target，如果 target
 * 存在返回下标，否则返回 -1。
 * 你必须编写一个具有 O(log n) 时间复杂度的算法。
 * 
 * 示例 1:
 * 输入: nums = [-1,0,3,5,9,12], target = 9
 * 输出: 4
 * 解释: 9 出现在 nums 中并且下标为 4
 * 
 * 示例 2:
 * 输入: nums = [-1,0,3,5,9,12], target = 2
 * 输出: -1
 * 解释: 2 不存在 nums 中因此返回 -1
 * 
 * 提示：
 * 你可以假设 nums 中的所有元素是不重复的。
 * n 将在 [1, 10000]之间。
 * nums 的每个元素都将在 [-9999, 9999]之间。
 */

class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int mid = l + r + 1 >> 1;
            if (nums[mid] <= target)
                l = mid;
            else
                r = mid - 1;
        }
        if (nums[l] == target)
            return l;
        else
            return -1;
    }
}
```


## 字符串模拟

### [43] 字符串相乘
```Java
/*
 * 给定两个以字符串形式表示的非负整数 num1 和 num2，返回 num1 和 num2 的乘积，它们的乘积也表示为字符串形式。
 * 注意：不能使用任何内置的 BigInteger 库或直接将输入转换为整数。
 *  
 * 示例 1: 
 * 输入: num1 = "2", num2 = "3"
 * 输出: "6"
 * 
 * 示例 2:
 * 输入: num1 = "123", num2 = "456"
 * 输出: "56088"

 * 提示：
 * 1 <= num1.length, num2.length <= 200
 * num1 和 num2 只能由数字组成。
 * num1 和 num2 都不包含任何前导零，除了数字0本身。
 */

class Solution {
    public String multiply(String num1, String num2) {
        int n = num1.length();
        int m = num2.length();
        int[] A = new int[n];
        int[] B = new int[m];
        // string ---> 数组
        for (int i = 0; i < n; i++) {
            A[i] = num1.charAt(n - 1 - i) - '0';
        }
        for (int i = 0; i < m; i++) {
            B[i] = num2.charAt(m - 1 - i) - '0';
        }
        // 计算
        int[] C = new int[n + m];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                C[i + j] += A[i] * B[j];
            }
        }
        // 进位
        for (int i = 0, t = 0; i < n + m; i++) {
            t += C[i];
            C[i] = t % 10;
            t /= 10;
        }
        String ans = "";
        int k = n + m - 1;
        // 去除前导0
        while (k >= 0 && C[k] == 0) {
            k--;
        }
        // 数组 ---> string
        while (k >= 0) {
            // int 强转为 char
            ans += (char) (C[k] + '0');
            k--;
        }
        // 特判：结果为0
        if (ans == "") {
            return "0";
        }
        return ans;
    }
}
```

## 链表

### [206] 反转链表
```Java
/*
 * 给你单链表的头节点 head ，请你反转链表，并返回反转后的链表。
 * 
 * 示例 1：
 * 输入：head = [1,2,3,4,5]
 * 输出：[5,4,3,2,1]
 * 
 * 示例 2：
 * 输入：head = [1,2]
 * 输出：[2,1]
 * 
 * 示例 3：
 * 输入：head = []
 * 输出：[]
 * 
 * 提示：
 * 链表中节点的数目范围是 [0, 5000]
 * -5000 
 * 
 * 进阶：链表可以选用迭代或递归方式完成反转。你能否用两种方法解决这道题？
 */

// 迭代
class SolutionDD {
    public ListNode reverseList(ListNode head) {
        // 如果链表为空，或只有一个节点，无需反转
        if (head == null || head.next == null)
            return head;
        // 定义当前节点指针 cur，初始指向头节点
        ListNode cur = head;
        // 定义前驱节点指针 pre，初始为 null（因为反转后，原头节点将变成尾节点，指向 null）
        ListNode pre = null;
        // 遍历整个链表
        while (cur != null) {
            // 暂存当前节点的下一个节点（防止反转后找不到后续链表）
            ListNode next = cur.next;
            // 将当前节点的 next 指针指向前驱节点 pre
            cur.next = pre;
            // pre 移动到当前节点位置
            pre = cur;
            // cur 移动到原本的下一个节点位置
            cur = next;
        }
        // 循环结束时 : cur 为 null , pre 刚好指向反转后链表的新的头节点
        return pre;
    }
}

// 递归
class SolutionDG {
    public ListNode reverseList(ListNode head) {
        // 终止条件：如果链表为空，或者只有一个节点，无需反转
        if (head == null || head.next == null)
            return head;
        // 反转当前节点后面的子链表
        // tail 是子链表反转后的新头节点（也就是原链表的最后一个节点）
        ListNode tail = reverseList(head.next);
        // 让当前节点的下一个节点指回当前节点，实现局部反转
        head.next.next = head;
        // 当前节点此时变成了反转后子链表的尾节点，其 next 必须置为 null
        head.next = null;
        // 返回反转后链表的头节点（始终是 tail）
        return tail;
    }
}

class ListNode {
    int val;
    ListNode next;

    ListNode() {
    }

    ListNode(int val) {
        this.val = val;
    }

    ListNode(int val, ListNode next) {
        this.val = val;
        this.next = next;
    }
}
```

### [92] 反转链表 II
```Java
/*
 * 给你单链表的头指针 head 和两个整数 left 和 right ，其中 left  。
 * 请你反转从位置 left 到位置 right 的链表节点，返回反转后的链表 。
 * 
 * 示例 1：
 * 输入：head = [1,2,3,4,5], left = 2, right = 4
 * 输出：[1,4,3,2,5]
 * 
 * 示例 2：
 * 输入：head = [5], left = 1, right = 1
 * 输出：[5]
 * 
 * 提示：
 * 链表中节点数目为 n
 * 1 
 * -500 
 * 1 
 * 
 * 进阶： 你可以使用一趟扫描完成反转吗？
 * 
 */

class Solution {
    public ListNode reverseBetween(ListNode head, int left, int right) {
        ListNode dummy = new ListNode(-1, head);
        ListNode a = dummy;
        // 翻转 [left,right]
        for (int i = 0; i < left - 1; i++) {
            a = a.next;
        }
        ListNode b = a.next;
        ListNode c = b.next;
        for (int i = 0; i < right - left; i++) {
            ListNode t = c.next;
            c.next = b;
            b = c;
            c = t;
        }
        // 先翻转 right 右侧
        a.next.next = c;
        // 再翻转 left 左侧
        a.next = b;
        return dummy.next;
    }
}

class ListNode {
    int val;
    ListNode next;

    ListNode() {
    }

    ListNode(int val) {
        this.val = val;
    }

    ListNode(int val, ListNode next) {
        this.val = val;
        this.next = next;
    }
}
```

### [83] 删除排序链表中的重复元素
```Java
/*
 * 给定一个已排序的链表的头 head ， 删除所有重复的元素，使每个元素只出现一次 。返回 已排序的链表 。
 * 
 * 示例 1：
 * 输入：head = [1,1,2]
 * 输出：[1,2]
 * 
 * 示例 2：
 * 输入：head = [1,1,2,3,3]
 * 输出：[1,2,3]
 * 
 * 提示：
 * 链表中节点数目在范围 [0, 300] 内
 * -100 <= Node.val <= 100
 * 题目数据保证链表已经按升序 排列
 */

class Solution {
    public ListNode deleteDuplicates(ListNode head) {
        // 链表中无元素或者只有一个元素 , 元素不可能重复
        if (head == null || head.next == null)
            return head;
        // 链表中至少两个元素
        ListNode ans = head;
        while (head.next != null) {
            if (head.val == head.next.val)
                head.next = head.next.next;
            else
                head = head.next;
        }
        return ans;
    }
}

class ListNode {
    int val;
    ListNode next;

    ListNode() {
    }

    ListNode(int val) {
        this.val = val;
    }

    ListNode(int val, ListNode next) {
        this.val = val;
        this.next = next;
    }
}
```

### [82] 删除排序链表中的重复元素 II
```Java
/*
 * 给定一个 已排序 的链表的头节点 head。
 * 删除原始链表中所有 重复 数字的节点，只留下 不同 的数字。
 * 返回 已排序 的链表。
 * 
 * 示例 1：
 * 输入：head = [1,2,3,3,4,4,5]
 * 输出：[1,2,5]
 * 
 * 示例 2：
 * 输入：head = [1,1,1,2,3]
 * 输出：[2,3]
 * 
 * 提示：
 * 链表中节点数目在范围 [0, 300] 内
 * -100 <= Node.val <= 100
 * 题目数据保证链表已经按升序 排列
 */

class Solution {
    public ListNode deleteDuplicates(ListNode head) {
        ListNode dummy = new ListNode(-1, head);
        ListNode p = dummy;
        while (p.next != null) {
            ListNode q = p.next;
            while (q != null && p.next.val == q.val) {
                q = q.next;
            }
            if (p.next.next == q) {
                p = p.next;
            } else {
                p.next = q;
            }
        }
        return dummy.next;
    }
}

class ListNode {
    int val;
    ListNode next;

    ListNode() {
    }

    ListNode(int val) {
        this.val = val;
    }

    ListNode(int val, ListNode next) {
        this.val = val;
        this.next = next;
    }
}
```
