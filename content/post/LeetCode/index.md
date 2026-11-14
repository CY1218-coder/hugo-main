+++
title = 'LeetCode'
date = 2026-11-14T10:10:00+08:00
draft = false
categories = ["算法"]
tags = []
+++

# 二分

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
