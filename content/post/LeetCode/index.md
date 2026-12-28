+++
title = 'LeetCodeHot'
date = 2026-08-31T10:10:00+08:00
draft = false
categories = ["算法"]
tags = []
+++


## 数学

### [470] 用 Rand7() 实现 Rand10()
```Java
/*
 * 给定方法 rand7 可生成 [1,7] 范围内的均匀随机整数，
 * 试写一个方法 rand10 生成 [1,10] 范围内的均匀随机整数。
 * 你只能调用 rand7() 且不能调用其他方法。请不要使用系统的 Math.random() 方法。
 * 
 * 每个测试用例将有一个内部参数 n，即你实现的函数 rand10() 在测试时将被调用的次数。
 * 请注意，这不是传递给 rand10() 的参数。
 * 
 * 示例 1:
 * 输入: 1
 * 输出: [2]
 * 
 * 示例 2:
 * 输入: 2
 * 输出: [2,8]
 * 
 * 示例 3:
 * 输入: 3
 * 输出: [3,8,10]
 * 
 * 提示:
 * 1 <= n <= 10^5
 * 
 * 进阶:
 * rand7()调用次数的 期望值 是多少 ?
 * 你能否尽量少调用 rand7() ?
 */
class Solution extends SolBase {
    public int rand10() {
        // 等概率生成 1 , 2 , ... , 49
        // 1 , 2 , 3 , 4 , 5 , 6 , 7
        // 8 , 9 , 10 , 11 , 12 , 13 , 14
        // 15 , 16 , 17 , 18 , 19 , 20 , 21
        // 22 , 23 , 24 , 25 , 26 , 27 , 28
        // 29 , 30 , 31 , 32 , 33 , 34 , 35
        // 36 , 37 , 38 , 39 , 40 , 41 , 42
        // 43 , 44 , 45 , 46 , 47 , 48 , 49
        int num = (rand7() - 1) * 7 + rand7();
        // 只需要 1 , 2 , ... , 40
        while (num < 1 || num > 40) {
            num = (rand7() - 1) * 7 + rand7();
        }
        return (num % 10) + 1;
    }
}
```


## 排序

### [88] 合并两个有序数组
![合并两个有序数组](20261228001.png)
```Java
/*
 * 给你两个按 非递减顺序 排列的整数数组 nums1 和 nums2，另有两个整数 m 和 n ，分别表示 nums1 和 nums2 中的元素数目。
 * 请你 合并 nums2 到 nums1 中，使合并后的数组同样按 非递减顺序 排列。
 * 注意：最终，合并后数组不应由函数返回，而是存储在数组 nums1 中。
 * 为了应对这种情况，nums1 的初始长度为 m + n，其中前 m 个元素表示应合并的元素，后 n 个元素为 0 ，应忽略。nums2 的长度为 n 。
 * 
 * 示例 1：
 * 输入：nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
 * 输出：[1,2,2,3,5,6]
 * 解释：需要合并 [1,2,3] 和 [2,5,6] 。
 * 合并结果是 [1,2,2,3,5,6] ，其中斜体加粗标注的为 nums1 中的元素。
 * 
 * 示例 2：
 * 输入：nums1 = [1], m = 1, nums2 = [], n = 0
 * 输出：[1]
 * 解释：需要合并 [1] 和 [] 。
 * 合并结果是 [1] 。
 * 
 * 示例 3：
 * 输入：nums1 = [0], m = 0, nums2 = [1], n = 1
 * 输出：[1]
 * 解释：需要合并的数组是 [] 和 [1] 。
 * 合并结果是 [1] 。
 * 注意，因为 m = 0 ，所以 nums1 中没有元素。nums1 中仅存的 0 仅仅是为了确保合并结果可以顺利存放到 nums1 中。
 * 
 * 提示：
 * nums1.length == m + n
 * nums2.length == n
 * 0 <= m, n <= 200
 * 1 <= m + n <= 200
 * -10^9 <= nums1[i], nums2[j] <= 10^9
 * 
 * 进阶：你可以设计实现一个时间复杂度为 O(m + n) 的算法解决此问题吗？
 */
class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        // 考虑到从前往后遍历会覆盖后续元素
        // 因此要从后往前遍历
        int k = m + n - 1;
        int i = m - 1;
        int j = n - 1;
        while (i >= 0 && j >= 0) {
            if (nums1[i] >= nums2[j]) {
                nums1[k] = nums1[i];
                k--;
                i--;
            } else {
                nums1[k] = nums2[j];
                k--;
                j--;
            }
        }
        // 处理剩下的某个数组
        while (i >= 0) {
            nums1[k] = nums1[i];
            k--;
            i--;
        }
        while (j >= 0) {
            nums1[k] = nums2[j];
            k--;
            j--;
        }
    }
}
```



### [179] 最大数
```Java
Arrays.sort() 默认是升序

Java 用 compareTo() 比较字符串

Arrays.sort 支持比较器的重载是: 
    Arrays.sort(T[] a, Comparator<? super T> c)
    这里的 T 必须是引用类型，例如 Integer[]，不能是 int[]

比较器返回值规则 compare(a, b)
    返回正数: b 排在 a 前
    返回负数: a 排在 b 前
    返回 0: 两者相等

String → int 用 Integer.parseInt()
int → String 用 String.valueOf()

/*
 * 给定一组非负整数 nums，重新排列每个数的顺序（每个数不可拆分）使之组成一个最大的整数。
 * 注意：输出结果可能非常大，所以你需要返回一个字符串而不是整数。
 * 
 * 示例 1：
 * 输入：nums = [10,2]
 * 输出："210"
 * 
 * 示例 2：
 * 输入：nums = [3,30,34,5,9]
 * 输出："9534330"
 * 
 * 提示：
 * 1 <= nums.length <= 100
 * 0 <= nums[i] <= 10^9
 */
class Solution {
    public String largestNumber(int[] nums) {
        StringBuilder ans = new StringBuilder();
        String[] str = new String[nums.length];
        for (int i = 0; i < nums.length; i++) {
            str[i] = String.valueOf(nums[i]);
        }
        Arrays.sort(str, new Comparator<String>() {
            @Override
            public int compare(String a, String b) {
                if ((a + b).compareTo(b + a) > 0) {
                    return -1;
                } else if ((a + b).compareTo(b + a) < 0) {
                    return 1;
                } else {
                    return 0;
                }
            }
        });
        // 如果有前导0，那么肯定答案是0
        if ("0".equals(str[0])) {
            return "0";
        }
        for (int i = 0; i < nums.length; i++) {
            ans.append(str[i]);
        }
        return ans.toString();
        // 如果不在前面进行特判，也可以最后用函数去除前导0
        // return removeZeros(ans.toString());
    }

    // 去除字符串前导零
    public String removeZeros(String s) {
        int i = 0;
        while (i < s.length() - 1 && s.charAt(i) == '0') {
            i++;
        }
        return s.substring(i);
    }
}
```




### [912] 排序数组
```Java
/*
 * 给你一个整数数组 nums，请你将该数组升序排列。
 * 你必须在 不使用任何内置函数 的情况下解决问题，时间复杂度为 O(nlog(n))，并且空间复杂度尽可能小。
 * 
 * 示例 1：
 * 输入：nums = [5,2,3,1]
 * 输出：[1,2,3,5]
 * 解释：数组排序后，某些数字的位置没有改变（例如，2 和 3），而其他数字的位置发生了改变（例如，1 和 5）。
 * 
 * 示例 2：
 * 输入：nums = [5,1,1,2,0,0]
 * 输出：[0,0,1,1,2,5]
 * 解释：请注意，nums 的值不一定唯一。
 * 
 * 提示：
 * 1 <= nums.length <= 5 * 10^4
 * -5 * 10^4 <= nums[i] <= 5 * 10^4
 */
class Solution {
    // 快排
    void quickSort(int[] q, int l, int r) {
        if (l >= r) {
            return;
        }
        int i = l - 1;
        int j = r + 1;
        int x = q[l + r >> 1];
        while (i < j) {
            do {
                i++;
            } while (q[i] < x);
            do {
                j--;
            } while (q[j] > x);
            if (i < j) {
                swap(q, i, j);
            }
        }
        quickSort(q, l, j);
        quickSort(q, j + 1, r);
    }

    // 交换数组中两个元素
    void swap(int[] nums, int a, int b) {
        int t = nums[a];
        nums[a] = nums[b];
        nums[b] = t;
    }

    public int[] sortArray(int[] nums) {
        quickSort(nums, 0, nums.length - 1);
        return nums;
    }
}
```

### [215] 数组中的第K个最大元素
```Java
/*
 * 给定整数数组 nums 和整数 k，请返回数组中第 k 个最大的元素。
 * 请注意，你需要找的是数组排序后的第 k 个最大的元素，而不是第 k 个不同的元素。
 * 你必须设计并实现时间复杂度为 O(n) 的算法解决此问题。
 * 
 * 示例 1:
 * 输入: [3,2,1,5,6,4], k = 2
 * 输出: 5
 * 
 * 示例 2:
 * 输入: [3,2,3,1,2,4,5,5,6], k = 4
 * 输出: 4
 * 
 * 提示： 
 * 1 <= k <= nums.length <= 10^5
 * -10^4 <= nums[i] <= 10^4
 */
class Solution {
    // 快速选择（基于快速排序）
    public int findKthLargest(int[] nums, int k) {
        return quickSort(0, nums.length - 1, nums, k - 1);
    }

    // 快速排序思想
    public int quickSort(int L, int R, int[] nums, int k) {
        if (L >= R) {
            return nums[k];
        }
        int i = L - 1;
        int j = R + 1;
        int x = nums[L + R >> 1];
        while (i < j) {
            do {
                i++;
            } while (nums[i] > x);
            do {
                j--;
            } while (nums[j] < x);
            if (i < j) {
                swap(nums, i, j);
            }
        }
        if (k <= j) {
            return quickSort(L, j, nums, k);
        } else {
            return quickSort(j + 1, R, nums, k);
        }
    }

    // 交换数组中两个元素
    void swap(int[] nums, int a, int b) {
        int t = nums[a];
        nums[a] = nums[b];
        nums[b] = t;
    }
}
```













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

### [74] 搜索二维矩阵
```Java
/*
 * 给你一个满足下述两条属性的 m x n 整数矩阵：
 * 每行中的整数从左到右按非严格递增顺序排列。
 * 每行的第一个整数大于前一行的最后一个整数。
 * 给你一个整数 target ，如果 target 在矩阵中，返回 true ；否则，返回 false 。
 * 你必须编写一个时间复杂度为 O(log(m * n)) 的解决方案。
 * 
 * 示例 1：
 * 输入：matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3
 * 输出：true
 * 
 * 示例 2：
 * 输入：matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13
 * 输出：false
 * 
 * 提示：
 * m == matrix.length
 * n == matrix[i].length
 * 1 <= m, n <= 100
 * -10^4 <= matrix[i][j], target <= 10^4
 */
class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        // 把每一行向后铺开，想象成二分
        // 注意：坐标转化 m行 n列
        int m = matrix.length;
        int n = matrix[0].length;
        int L = 0;
        int R = m * n - 1;
        while (L < R) {
            int mid = L + R >> 1;
            if (matrix[mid / n][mid % n] >= target)
                R = mid;
            else
                L = mid + 1;
        }
        return matrix[R / n][R % n] == target;
    }
}
```


### [240] 搜索二维矩阵 II
```Java
/*
 * 编写一个高效的算法来搜索 m x n 矩阵 matrix 中的一个目标值 target 。该矩阵具有以下特性：
 * 每行的元素从左到右升序排列。
 * 每列的元素从上到下升序排列。
 * 
 * 示例 1：
 * 输入：matrix =
 * [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]],
 * target = 5
 * 输出：true
 * 
 * 示例 2：
 * 输入：matrix =
 * [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]],
 * target = 20
 * 输出：false
 * 
 * 提示：
 * m == matrix.length
 * n == matrix[i].length
 * 1 <= n, m <= 300
 * -10^9 <= matrix[i][j] <= 10^9
 * 每行的所有元素从左到右升序排列
 * 每列的所有元素从上到下升序排列
 * -10^9 <= target <= 10^9
 */
class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        // 从右上角开始出发，删矩阵
        int m = matrix.length;
        int n = matrix[0].length;
        int i = 0, j = n - 1;
        while (i >= 0 && i < m && j >= 0 && j < n) {
            // 相等：找到
            if (matrix[i][j] == target)
                return true;
            // 大于：当前列一定没有 ---> 左移
            else if (matrix[i][j] > target)
                j--;
            // 小于：当前行一定没有 ---> 下移
            else
                i++;
        }
        return false;
    }
}
```


### [162] 寻找峰值
```Java
/*
 * 峰值元素是指其值严格大于左右相邻值的元素。
 * 给你一个整数数组 nums，找到峰值元素并返回其索引。
 * 数组可能包含多个峰值，在这种情况下，返回 任何一个峰值 所在位置即可。
 * 你可以假设 nums[-1] = nums[n] = -∞ 。
 * 你必须实现时间复杂度为 O(log n) 的算法来解决此问题。
 * 
 * 示例 1：
 * 输入：nums = [1,2,3,1]
 * 输出：2
 * 解释：3 是峰值元素，你的函数应该返回其索引 2。
 * 
 * 示例 2：
 * 输入：nums = [1,2,1,3,5,6,4]
 * 输出：1 或 5 
 * 解释：你的函数可以返回索引 1，其峰值元素为 2；
 * 或者返回索引 5， 其峰值元素为 6。
 * 
 * 提示：
 * 1 <= nums.length <= 1000
 * -2^31 <= nums[i] <= 2^31 - 1
 * 对于所有有效的 i 都有 nums[i] != nums[i + 1]
 */
class Solution {
    public int findPeakElement(int[] nums) {
        // 对于所有有效的 i 都有 nums[i] != nums[i + 1]
        // 如果 i<n−1 且 nums[i]<nums[i+1]，那么[i+1,n−1]中至少存在一个峰值
        // 如果 i<n−1 且 nums[i]>nums[i+1]，那么[0,i]中至少存在一个峰值
        int L = 0;
        int R = nums.length - 1;
        while (L < R) {
            int mid = L + R >> 1;
            if (nums[mid] < nums[mid + 1])
                L = mid + 1;
            else
                R = mid;
        }
        return L;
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


## 哈希

### [1] 两数之和
```Java
/*
 * 给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出 和为目标值 target  的那 两个 整数，并返回它们的数组下标。
 * 你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。
 * 你可以按任意顺序返回答案。
 * 
 * 示例 1：
 * 输入：nums = [2,7,11,15], target = 9
 * 输出：[0,1]
 * 解释：因为 nums[0] + nums[1] == 9 ，返回 [0, 1] 。
 * 
 * 示例 2：
 * 输入：nums = [3,2,4], target = 6
 * 输出：[1,2]
 * 
 * 示例 3：
 * 输入：nums = [3,3], target = 6
 * 输出：[0,1]
 * 
 * 提示：
 * 2 <= nums.length <= 10^4
 * -10^9 <= nums[i] <= 10^9
 * -10^9 <= target <= 10^9
 * 只会存在一个有效答案
 * 
 * 进阶：你可以想出一个时间复杂度小于 O(n^2) 的算法吗？
 */
class Solution {
    public int[] twoSum(int[] nums, int target) {
        int[] ans = new int[2];
        HashMap<Integer, Integer> hashMap = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int temp=target-nums[i];
            if(hashMap.containsKey(temp)){
                ans[0]=i;
                ans[1]=hashMap.get(temp);
                break;
            }
            hashMap.put(nums[i], i);
        }
        return ans;
    }
}
```




### [3] 无重复字符的最长子串
```Java
/*
 * 给定一个字符串 s ，请你找出其中不含有重复字符的 最长 子串 的长度。
 * 
 * 示例 1:
 * 输入: s = "abcabcbb"
 * 输出: 3 
 * 解释: 因为无重复字符的最长子串是 "abc"，所以其长度为 3。注意 "bca" 和 "cab" 也是正确答案。
 * 
 * 示例 2:
 * 输入: s = "bbbbb"
 * 输出: 1
 * 解释: 因为无重复字符的最长子串是 "b"，所以其长度为 1。
 * 
 * 示例 3:
 * 输入: s = "pwwkew"
 * 输出: 3
 * 解释: 因为无重复字符的最长子串是 "wke"，所以其长度为 3。
 * 请注意，你的答案必须是 子串 的长度，"pwke" 是一个子序列，不是子串。
 * 
 * 提示：
 * 0 <= s.length <= 10^5
 * s 由英文字母、数字、符号和空格组成
 */
class Solution {
    public int lengthOfLongestSubstring(String s) {
        int ans = 0;
        HashMap<Character, Integer> hashmap = new HashMap<>();
        // 右指针遍历
        for (int i = 0, j = 0; i < s.length(); i++) {
            // 更新hashmap
            if (hashmap.containsKey(s.charAt(i))) {
                hashmap.put(s.charAt(i), hashmap.get(s.charAt(i)) + 1);
            } else {
                hashmap.put(s.charAt(i), 1);
            }
            // 新加入的字母重复了
            while (hashmap.get(s.charAt(i)) > 1) {
                // 更新hashmap
                hashmap.put(s.charAt(j), hashmap.get(s.charAt(j)) - 1);
                // 更新左指针
                j++;
            }
            // 更新答案
            ans = Math.max(ans, i - j + 1);
        }
        return ans;
    }
}
```


### [560] 和为 K 的子数组
```Java
/*
 * 给你一个整数数组 nums 和一个整数 k ，请你统计并返回 该数组中和为 k 的子数组的个数 。
 * 子数组是数组中元素的连续非空序列。
 * 
 * 示例 1：
 * 输入：nums = [1,1,1], k = 2
 * 输出：2
 * 
 * 示例 2：
 * 输入：nums = [1,2,3], k = 3
 * 输出：2
 * 
 * 提示：
 * 1 <= nums.length <= 2 * 10^4
 * -1000 <= nums[i] <= 1000
 * -10^7 <= k <= 10^7
 */
class Solution {
    public int subarraySum(int[] nums, int k) {
        int ans = 0;
        int n = nums.length;
        // 前缀和：s[i] 表示 nums 中前 i 个数的总和
        int[] s = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            s[i] = s[i - 1] + nums[i - 1];
        }
        // s[i]-s[j] = k（[j,i)这个区间的和，j<i）
        // s[j] = s[i]-k
        HashMap<Integer, Integer> hashMap = new HashMap<>();
        for (int i = 0; i <= n; i++) {
            ans += hashMap.getOrDefault(s[i] - k, 0);
            int tmp = hashMap.getOrDefault(s[i], 0);
            hashMap.put(s[i], tmp + 1);
        }
        return ans;
        // getOrDefault(key, defaultValue)
        // 如果 map 里存在这个 key，返回对应的 value
        // 不存在，就返回 defaultValue，不会返回 null
    }
}
```



## 递归

### [70] 爬楼梯
```Java
/*
 * 假设你正在爬楼梯。需要 n 阶你才能到达楼顶。
 * 每次你可以爬 1 或 2 个台阶。你有多少种不同的方法可以爬到楼顶呢？
 * 
 * 示例 1：
 * 输入：n = 2
 * 输出：2
 * 解释：有两种方法可以爬到楼顶。
 * 1. 1 阶 + 1 阶
 * 2. 2 阶
 * 
 * 示例 2：
 * 输入：n = 3
 * 输出：3
 * 解释：有三种方法可以爬到楼顶。
 * 1. 1 阶 + 1 阶 + 1 阶
 * 2. 1 阶 + 2 阶
 * 3. 2 阶 + 1 阶
 * 
 * 提示：
 * 1 <= n <= 45
 */
class Solution {
    int[] arr = new int[46];

    public int climbStairs(int n) {
        arr[1] = 1;
        arr[2] = 2;
        for (int i = 3; i <= n; i++) {
            arr[i] = arr[i - 1] + arr[i - 2];
        }
        return arr[n];
    }
}
```

### [377] 组合总和 Ⅳ
```Java
/*
 * 给你一个由 不同 整数组成的数组 nums ，和一个目标整数 target 。
 * 请你从 nums 中找出并返回总和为 target 的元素组合的个数。
 * 题目数据保证答案符合 32 位整数范围。
 * 
 * 示例 1：
 * 输入：nums = [1,2,3], target = 4
 * 输出：7
 * 解释：
 * 所有可能的组合为：
 * (1, 1, 1, 1)
 * (1, 1, 2)
 * (1, 2, 1)
 * (1, 3)
 * (2, 1, 1)
 * (2, 2)
 * (3, 1)
 * 请注意，顺序不同的序列被视作不同的组合。
 * 
 * 示例 2：
 * 输入：nums = [9], target = 3
 * 输出：0
 * 
 * 提示：
 * 1 <= nums.length <= 200
 * 1 <= nums[i] <= 1000
 * nums 中的所有元素 互不相同
 * 1 <= target <= 1000
 * 
 * 进阶：如果给定的数组中含有负数会发生什么？问题会产生何种变化？如果允许负数出现，需要向题目中添加哪些限制条件？
 */
class Solution {
    public int combinationSum4(int[] nums, int m) {
        int[] f = new int[m + 1];
        // f[i]：i 的所有划分方案的集合
        // 属性：集合的个数
        f[0] = 1; // 空集算一种方案
        for (int i = 1; i <= m; i++) {
            for (int j = 0; j < nums.length; j++) {
                if (i - nums[j] >= 0) {
                    f[i] += f[i - nums[j]];
                }
            }
        }
        return f[m];
    }
}
```




## 搜索

### [46] 全排列
```Java
/*
 * 给定一个不含重复数字的数组 nums ，返回其 所有可能的全排列 。你可以 按任意顺序 返回答案。
 * 
 * 示例 1：
 * 输入：nums = [1,2,3]
 * 输出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
 * 
 * 示例 2：
 * 输入：nums = [0,1]
 * 输出：[[0,1],[1,0]]
 * 
 * 示例 3：
 * 输入：nums = [1]
 * 输出：[[1]]
 * 
 * 提示：
 * 1 <= nums.length <= 6
 * -10 <= nums[i] <= 10
 * nums 中的所有整数 互不相同
 */
class Solution {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> tmp = new ArrayList<>();
    boolean[] flag = null;

    public List<List<Integer>> permute(int[] nums) {
        flag = new boolean[nums.length];
        dfs(0, nums);
        return ans;
    }

    public void dfs(int cnt, int[] nums) {
        if (cnt == nums.length) {
            ans.add(new ArrayList<>(tmp));
        }
        for (int i = 0; i < nums.length; i++) {
            if (flag[i] == false) {
                tmp.add(nums[i]);
                flag[i] = true;
                dfs(cnt + 1, nums);
                flag[i] = false;
                tmp.removeLast();
            }
        }
    }
}
```


### [47] 全排列 II
```Java
/*
 * 给定一个可包含重复数字的序列 nums ，按任意顺序 返回所有不重复的全排列。
 * 
 * 示例 1：
 * 输入：nums = [1,1,2]
 * 输出：
 * [[1,1,2],
 * ⁠[1,2,1],
 * ⁠[2,1,1]]
 * 
 * 示例 2：
 * 输入：nums = [1,2,3]
 * 输出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
 * 
 * 提示：
 * 1 <= nums.length <= 8
 * -10 <= nums[i] <= 10
 */
class Solution {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> tmp = new ArrayList<>();
    boolean[] flag = null;

    public List<List<Integer>> permuteUnique(int[] nums) {
        flag = new boolean[nums.length];
        // 排序
        Arrays.sort(nums);
        dfs(0, nums);
        return ans;
    }

    public void dfs(int cnt, int[] nums) {
        if (cnt == nums.length) {
            ans.add(new ArrayList<>(tmp));
        }
        for (int i = 0; i < nums.length; i++) {
            if (flag[i] == false) {
                tmp.add(nums[i]);
                flag[i] = true;
                dfs(cnt + 1, nums);
                flag[i] = false;
                tmp.removeLast();
                // 跳过相同的数
                while (i + 1 < nums.length && nums[i + 1] == nums[i]) {
                    i++;
                }
            }
        }
    }
}
```



### [78] 子集

![](20261205001.png)

```Java
/*
 * 给你一个整数数组 nums ，数组中的元素 互不相同 。
 * 返回该数组所有可能的子集（幂集）。
 * 
 * 解集 不能 包含重复的子集。你可以按 任意顺序 返回解集。
 * 
 * 示例 1：
 * 输入：nums = [1,2,3]
 * 输出：[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
 * 
 * 示例 2：
 * 输入：nums = [0]
 * 输出：[[],[0]]
 * 
 * 提示：
 * 1 <= nums.length <= 10
 * -10 <= nums[i] <= 10
 * nums 中的所有元素 互不相同
 */
class Solution {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> tmp = new ArrayList<>();

    public List<List<Integer>> subsets(int[] nums) {
        dfs(0, nums);
        return ans;
    }

    // 循环挑下一个元素，每节点直接收集
    public void dfs(int begin, int[] nums) {
        // 收集当前子集
        ans.add(new ArrayList<>(tmp));
        // 从 begin 开始往后挑元素，不回头选前面的
        for (int i = begin; i < nums.length; i++) {
            tmp.add(nums[i]);
            dfs(i + 1, nums);
            tmp.removeLast();
        }
    }
}
```

### [131] 分割回文串
```Java
/*
 * 给你一个字符串 s，请你将 s 分割成一些 子串，使每个子串都是 回文串 。
 * 返回 s 所有可能的分割方案。
 * 
 * 示例 1：
 * 输入：s = "aab"
 * 输出：[["a","a","b"],["aa","b"]]
 * 
 * 示例 2：
 * 输入：s = "a"
 * 输出：[["a"]]
 * 
 * 提示：
 * 1 <= s.length <= 16
 * s 仅由小写英文字母组成
 */
class Solution {
    // dp[i][j]：字符串的[i～j]这段是否为回文串
    // dp[i][j] = dp[i+1][j-1]是否为回文串? s[i]==s[j]?
    boolean[][] dp = null;
    List<List<String>> ans = new ArrayList<>();
    List<String> tmp = new ArrayList<>();

    public List<List<String>> partition(String s) {
        int n = s.length();
        dp = new boolean[n][n];
        // dp[i][j] 依赖 dp[i+1][j-1] ，因此先枚举j 再枚举i
        for (int j = 0; j < n; j++) {
            for (int i = 0; i <= j; i++) {
                if (s.charAt(i) == s.charAt(j)) {
                    // 长度至少为 4
                    if (j - i >= 3) {
                        // 内部是否为回文串
                        if (dp[i + 1][j - 1] == true) {
                            dp[i][j] = true;
                        }
                    }
                    // 长度 0、1、2、3是回文串
                    else {
                        dp[i][j] = true;
                    }
                }
            }
        }
        dfs(0, s);
        return ans;
    }

    public void dfs(int idx, String s) {
        if (idx == s.length()) {
            ans.add(new ArrayList<>(tmp));
            return;
        }
        for (int i = idx; i < s.length(); i++) {
            if (dp[idx][i] == true) {
                tmp.add(s.substring(idx, i + 1));
                dfs(i + 1, s);
                tmp.removeLast();
            }
        }
    }
}
```


### [93] 复原 IP 地址
```Java
/*
 * 有效 IP 地址 正好由四个整数（每个整数位于 0 到 255 之间组成，且不能含有前导 0），整数之间用 '.' 分隔。
 * 
 * 例如："0.1.2.201" 和 "192.168.1.1" 是 有效 IP 地址，但是 "0.011.255.245"、"192.168.1.312"
 * 和 "192.168@1.1" 是 无效 IP 地址。
 * 
 * 给定一个只包含数字的字符串 s ，用以表示一个 IP 地址，返回所有可能的有效 IP 地址，这些地址可以通过在 s 中插入 '.' 来形成。你 不能
 * 重新排序或删除 s 中的任何数字。你可以按 任何 顺序返回答案。
 * 
 * 示例 1：
 * 输入：s = "25525511135"
 * 输出：["255.255.11.135","255.255.111.35"]
 * 
 * 示例 2：
 * 输入：s = "0000"
 * 输出：["0.0.0.0"]
 * 
 * 示例 3：
 * 输入：s = "101023"
 * 输出：["1.0.10.23","1.0.102.3","10.1.0.23","10.10.2.3","101.0.2.3"]
 * 
 * 提示：
 * 1 <= s.length <= 20
 * s 仅由数字组成
 */
class Solution {
    List<String> ans = new ArrayList<>();

    public List<String> restoreIpAddresses(String s) {
        dfs(0, 0, "", s);
        return ans;
    }

    public void dfs(int idx, int cnt, String tmp, String s) {
        if (idx == s.length()) {
            if (cnt == 4) {
                // 去掉最后一个 "."
                int n = tmp.length();
                ans.add(tmp.substring(0, n - 1));
            }
            return;
        }
        // 剪枝：数超过4个必然不合法
        if (cnt > 4) {
            return;
        }
        // 枚举后面的数
        for (int i = idx, num = 0; i < s.length(); i++) {
            // 处理前导零
            if (i > idx && s.charAt(idx) == '0') {
                break;
            }
            // 处理当前数
            num = num * 10 + s.charAt(i) - '0';
            // 当前数合法
            if (num >= 0 && num <= 255) {
                // 继续搜下一位
                dfs(i + 1, cnt + 1, tmp + String.valueOf(num) + ".", s);
            }
            // 当前数不合法
            else {
                break;
            }
        }
    }
}
```


### [140] 单词拆分 II
```Java
/*
 * 给定一个字符串 s 和一个字符串字典 wordDict ，在字符串 s 中增加空格来构建一个句子，使得句子中所有的单词都在词典中。
 * 以任意顺序返回所有这些可能的句子。
 * 注意：词典中的同一个单词可能在分段中被重复使用多次。
 * 
 * 示例 1：
 * 输入:s = "catsanddog", wordDict = ["cat","cats","and","sand","dog"]
 * 输出:["cats and dog","cat sand dog"]
 * 
 * 示例 2：
 * 输入:s = "pineapplepenapple", wordDict =
 * ["apple","pen","applepen","pine","pineapple"]
 * 输出:["pine apple pen apple","pineapple pen apple","pine applepen apple"]
 * 解释: 注意你可以重复使用字典中的单词。
 * 
 * 示例 3：
 * 输入:s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
 * 输出:[]
 * 
 * 提示：
 * 1 <= s.length <= 20
 * 1 <= wordDict.length <= 1000
 * 1 <= wordDict[i].length <= 10
 * s 和 wordDict[i] 仅有小写英文字母组成
 * wordDict 中所有字符串都 不同
 */
class Solution {
    List<String> ans = new ArrayList<>();
    Set<String> set = null;
    boolean[] dp = null;

    public List<String> wordBreak(String s, List<String> wordDict) {
        s = " " + s;
        int n = s.length();
        // dp[i]：所有由 s[1...i] 拆分成 wordDict 中元素的方案的集合
        // 属性：是否能拆分成功
        dp = new boolean[n];
        // 哈希表
        set = new HashSet<>();
        for (String word : wordDict) {
            set.add(word);
        }
        dp[0] = true;
        for (int i = 1; i < n; i++) {
            for (int j = 1; j <= i; j++) {
                String tmp = s.substring(j, i + 1);
                if (set.contains(tmp)) {
                    dp[i] = dp[i] || dp[j - 1];
                }
            }
        }
        // 搜索
        dfs(s, 1, "");
        return ans;
    }

    // idx：当前从 s 的哪个位置开始选单词
    public void dfs(String s, int idx, String tmp) {
        // 走到字符串末尾，收集答案
        if (idx == s.length()) {
            // 去掉末尾空格
            ans.add(tmp.substring(0, tmp.length() - 1));
            return;
        }
        // 枚举从 idx 出发，到 i 结束作为一个单词
        for (int i = idx; i < s.length(); i++) {
            String word = s.substring(idx, i + 1);
            // 两个条件：单词存在，并且前面的部分可以拆分（剪枝）
            if (set.contains(word) && dp[i]) {
                dfs(s, i + 1, tmp + s.substring(idx, i + 1) + " ");
            }
        }
    }
}
```


### [22] 括号生成
```Java
/*
 * 数字 n 代表生成括号的对数，请你设计一个函数，用于能够生成所有可能的并且 有效的 括号组合。
 * 
 * 示例 1：
 * 输入：n = 3
 * 输出：["((()))","(()())","(())()","()(())","()()()"]
 * 
 * 示例 2：
 * 输入：n = 1
 * 输出：["()"]
 * 
 * 提示：
 * 1 <= n <= 8
 */
class Solution {
    // 括号序列合法的充分必要条件（一种）
    // 1.任意前缀中左括号的数量大于等于右括号数量。
    // 2.左括号数量等于右括号数量。
    public List<String> ans = new ArrayList<>();

    public List<String> generateParenthesis(int n) {
        dfs(0, 0, n, "");
        return ans;
    }

    public void dfs(int cntL, int cntR, int n, String tmp) {
        if (cntL == n && cntR == n) {
            ans.add(tmp);
            return;
        }
        if (cntL < n) {
            dfs(cntL + 1, cntR, n, tmp + "(");
        }
        if (cntR < n && cntL > cntR) {
            dfs(cntL, cntR + 1, n, tmp + ")");
        }
    }
}
```


### [39] 组合总和
```Java
/*
 * 给你一个 无重复元素 的整数数组 candidates 和一个目标整数 target ，
 * 找出 candidates 中可以使数字和为目标数 target 的 所有 不同组合 ，并以列表形式返回。
 * 你可以按 任意顺序 返回这些组合。
 * candidates 中的 同一个 数字可以 无限制重复被选取 。
 * 如果至少一个数字的被选数量不同，则两种组合是不同的。 
 * 对于给定的输入，保证和为 target 的不同组合数少于 150 个。
 * 
 * 示例 1：
 * 输入：candidates = [2,3,6,7], target = 7
 * 输出：[[2,2,3],[7]]
 * 解释：
 * 2 和 3 可以形成一组候选，2 + 2 + 3 = 7 。注意 2 可以使用多次。
 * 7 也是一个候选， 7 = 7 。
 * 仅有这两种组合。
 * 
 * 示例 2：
 * 输入: candidates = [2,3,5], target = 8
 * 输出: [[2,2,2,2],[2,3,3],[3,5]]
 * 
 * 示例 3：
 * 输入: candidates = [2], target = 1
 * 输出: []
 * 
 * 提示：
 * 1 <= candidates.length <= 30
 * 2 <= candidates[i] <= 40
 * candidates 的所有元素 互不相同
 * 1 <= target <= 40
 */
class Solution {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> tmp = new ArrayList<>();

    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        dfs(candidates, 0, target);
        return ans;
    }

    void dfs(int[] nums, int cnt, int target) {
        // 所有数字都处理完了
        if (cnt == nums.length) {
            if (target == 0) {
                // 必须拷贝，不能直接存引用
                ans.add(new ArrayList<>(tmp));
            }
            return;
        }

        int num = nums[cnt];

        // 枚举当前数字选 i 个
        for (int i = 0; i * num <= target; i++) {
            // 选 i 个，就添加 i 次
            for (int j = 0; j < i; j++) {
                tmp.add(num);
            }

            // 递归处理下一个数字
            dfs(nums, cnt + 1, target - i * num);

            // 撤销：删掉刚加的 i 个
            for (int j = 0; j < i; j++) {
                tmp.remove(tmp.size() - 1);
            }
        }
    }
}
```


### [40] 组合总和 II
```Java
/*
 * 给定一个候选人编号的集合 candidates 和一个目标数 target ，找出 candidates 中所有可以使数字和为 target 的组合。
 * candidates 中的每个数字在每个组合中只能使用 一次 。
 * 注意：解集不能包含重复的组合。 
 * 
 * 示例 1:
 * 输入: candidates = [10,1,2,7,6,1,5], target = 8,
 * 输出:
 * [
 * [1,1,6],
 * [1,2,5],
 * [1,7],
 * [2,6]
 * ]
 * 
 * 示例 2:
 * 输入: candidates = [2,5,2,1,2], target = 5,
 * 输出:
 * [
 * [1,2,2],
 * [5]
 * ]
 * 
 * 提示:
 * 1 <= candidates.length <= 100
 * 1 <= candidates[i] <= 50
 * 1 <= target <= 30
 */
class Solution {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> tmp = new ArrayList<>();

    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        // 排序
        Arrays.sort(candidates);
        dfs(candidates, 0, target);
        return ans;
    }

    void dfs(int[] nums, int cnt, int target) {
        // 所有数字都处理完了
        if (cnt == nums.length) {
            if (target == 0) {
                // 必须拷贝，不能直接存引用
                ans.add(new ArrayList<>(tmp));
            }
            return;
        }

        int num = nums[cnt];

        // 统计当前这个相同数字一共有多少个
        int count = 1;
        while (cnt + count < nums.length && nums[cnt + count] == num) {
            count++;
        }

        // 枚举当前数字选 i 个
        for (int i = 0; i <= count && i * num <= target; i++) {
            // 选 i 个，就添加 i 次
            for (int j = 0; j < i; j++) {
                tmp.add(num);
            }

            // 递归处理下一个数字
            dfs(nums, cnt + count, target - i * num);

            // 撤销：删掉刚加的 i 个
            for (int j = 0; j < i; j++) {
                tmp.remove(tmp.size() - 1);
            }
        }
    }
}
```

### [216] 组合总和 III
```Java
/*
 * 找出所有相加之和为 n 的 k 个数的组合，且满足下列条件：
 * 只使用数字1到9
 * 每个数字 最多使用一次 
 * 返回 所有可能的有效组合的列表 。该列表不能包含相同的组合两次，组合可以以任何顺序返回。
 * 
 * 示例 1:
 * 输入: k = 3, n = 7
 * 输出: [[1,2,4]]
 * 解释:
 * 1 + 2 + 4 = 7
 * 没有其他符合的组合了。
 * 
 * 示例 2:
 * 输入: k = 3, n = 9
 * 输出: [[1,2,6], [1,3,5], [2,3,4]]
 * 解释:
 * 1 + 2 + 6 = 9
 * 1 + 3 + 5 = 9
 * 2 + 3 + 4 = 9
 * 没有其他符合的组合了。
 * 
 * 示例 3:
 * 输入: k = 4, n = 1
 * 输出: []
 * 解释: 不存在有效的组合。
 * 在[1,9]范围内使用4个不同的数字，我们可以得到的最小和是1+2+3+4 = 10，因为10 > 1，没有有效的组合。
 * 
 * 提示:
 * 2 <= k <= 9
 * 1 <= n <= 60
 */
class Solution {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> tmp = new ArrayList<>();

    public List<List<Integer>> combinationSum3(int k, int target) {
        dfs(1, target, k);
        return ans;
    }

    void dfs(int num, int target, int k) {
        if (num > 9) {
            if (target == 0 && k == 0) {
                ans.add(new ArrayList<>(tmp));
            }
            return;
        }
        // 不选
        dfs(num + 1, target, k);
        // 选一个
        tmp.add(num);
        dfs(num + 1, target - num, k - 1);
        tmp.removeLast();
    }
}
```


### [200] 岛屿数量
```Java
/*
 * 给你一个由 '1'（陆地）和 '0'（水）组成的的二维网格，请你计算网格中岛屿的数量。
 * 岛屿总是被水包围，并且每座岛屿只能由水平方向和/或竖直方向上相邻的陆地连接形成。
 * 此外，你可以假设该网格的四条边均被水包围。
 * 
 * 示例 1：
 * 输入：grid = [
 * ['1','1','1','1','0'],
 * ['1','1','0','1','0'],
 * ['1','1','0','0','0'],
 * ['0','0','0','0','0']
 * ]
 * 输出：1
 * 
 * 示例 2：
 * 输入：grid = [
 * ['1','1','0','0','0'],
 * ['1','1','0','0','0'],
 * ['0','0','1','0','0'],
 * ['0','0','0','1','1']
 * ]
 * 输出：3
 * 
 * 提示：
 * m == grid.length
 * n == grid[i].length
 * 1 <= m, n <= 300
 * grid[i][j] 的值为 '0' 或 '1'
 */
class Solution {
    // 四个方向
    int dx[] = { -1, 0, 1, 0 };
    int dy[] = { 0, -1, 0, 1 };
    // 核心函数
    public int numIslands(char[][] grid) {
        int ans = 0;
        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[i].length; j++) {
                // 遇到 '1' 进行dfs , 并更新答案
                if (grid[i][j] == '1') {
                    dfs(i, j, grid);
                    ans++;
                }
            }
        }
        return ans;
    }
    // dfs
    public void dfs(int x, int y, char[][] grid) {
        // 更新地图
        grid[x][y] = 0;
        // 遍历四个方向
        for (int i = 0; i < 4; i++) {
            int a = x + dx[i];
            int b = y + dy[i];
            // 不能越界 并且 当前是'1' , 进行dfs
            if (a >= 0 && a < grid.length && b >= 0 && b < grid[0].length && grid[a][b] == '1') {
                dfs(a, b, grid);
            }
        }
        return;
    }
}
```

### [695] 岛屿的最大面积
```Java
/*
 * 给你一个大小为 m x n 的二进制矩阵 grid 。
 * 岛屿 是由一些相邻的 1 (代表土地) 构成的组合，这里的「相邻」要求两个 1 必须在 水平或者竖直的四个方向上 相邻。
 * 你可以假设 grid的四个边缘都被 0（代表水）包围着。
 * 岛屿的面积是岛上值为 1 的单元格的数目。
 * 计算并返回 grid 中最大的岛屿面积。如果没有岛屿，则返回面积为 0 。
 * 
 * 示例 1：
 * 输入：grid =
 * [[0,0,1,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,1,1,0,1,0,0,0,0,0,0,0,0],[0,1,0,0,1,1,0,0,1,0,1,0,0],[0,1,0,0,1,1,0,0,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,0]]
 * 输出：6
 * 解释：答案不应该是 11 ，因为岛屿只能包含水平或垂直这四个方向上的 1 。
 * 
 * 示例 2：
 * 输入：grid = [[0,0,0,0,0,0,0,0]]
 * 输出：0
 * 
 * 提示：
 * m == grid.length
 * n == grid[i].length
 * 1 <= m, n <= 50
 * grid[i][j] 为 0 或 1
 */
class Solution {
    int[] dx = { 0, 0, 1, -1 };
    int[] dy = { 1, -1, 0, 0 };
    int m = 0;
    int n = 0;

    public int maxAreaOfIsland(int[][] grid) {
        m = grid.length;
        n = grid[0].length;
        int ans = 0;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 1) {
                    int tmp = dfs(i, j, grid);
                    ans = Math.max(ans, tmp);
                }
            }
        }
        return ans;
    }

    public int dfs(int x, int y, int[][] grid) {
        int cnt = 1;
        grid[x][y] = 0;
        for (int i = 0; i < 4; i++) {
            int xx = x + dx[i];
            int yy = y + dy[i];
            if (xx >= 0 && xx < m && yy >= 0 && yy < n) {
                if (grid[xx][yy] == 1) {
                    cnt += dfs(xx, yy, grid);
                }
            }
        }
        return cnt;
    }
}
```

### [207] 课程表
```Java
/*
 * 你这个学期必须选修 numCourses 门课程，记为 0 到 numCourses - 1 。
 * 在选修某些课程之前需要一些先修课程。 先修课程按数组 prerequisites 给出，其中 prerequisites[i] = [ai, bi]
 * ，表示如果要学习课程 ai 则 必须 先学习课程  bi 。
 * 例如，先修课程对 [0, 1] 表示：想要学习课程 0 ，你需要先完成课程 1 。
 * 请你判断是否可能完成所有课程的学习？如果可以，返回 true ；否则，返回 false 。
 * 
 * 示例 1：
 * 输入：numCourses = 2, prerequisites = [[1,0]]
 * 输出：true
 * 解释：总共有 2 门课程。学习课程 1 之前，你需要完成课程 0 。这是可能的。
 * 
 * 示例 2：
 * 输入：numCourses = 2, prerequisites = [[1,0],[0,1]]
 * 输出：false
 * 解释：总共有 2 门课程。学习课程 1 之前，你需要先完成​课程 0 ；并且学习课程 0 之前，你还应先完成课程 1 。这是不可能的。
 * 
 * 提示：
 * 1 <= numCourses <= 2000
 * 0 <= prerequisites.length <= 5000
 * prerequisites[i].length == 2
 * 0 <= ai, bi < numCourses
 * prerequisites[i] 中的所有课程对 互不相同
 */
class Solution {
    // 判断是否有拓扑序列
    public boolean canFinish(int n, int[][] prerequisites) {
        // 构造图
        int[][] G = new int[n][n];
        // 初始时入度为0的点
        int[] d = new int[n];
        for (int i = 0; i < prerequisites.length; i++) {
            int a = prerequisites[i][0];
            int b = prerequisites[i][1];
            G[b][a] = 1;
            d[a]++;
        }
        // 保存遍历点的个数
        int cnt = 0;
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (d[i] == 0) {
                q.add(i);
            }
        }
        while (!q.isEmpty()) {
            int idx = q.poll();
            cnt++;
            for (int i = 0; i < n; i++) {
                if (G[idx][i] == 1) {
                    d[i]--;
                    if (d[i] == 0) {
                        q.add(i);
                    }
                }
            }
        }
        return cnt == n;
    }
}
```


## 模拟

### [2] 两数相加
```Java
/*
 * 给你两个 非空 的链表，表示两个非负的整数。
 * 它们每位数字都是按照 逆序 的方式存储的，并且每个节点只能存储 一位 数字。
 * 请你将两个数相加，并以相同形式返回一个表示和的链表。
 * 你可以假设除了数字 0 之外，这两个数都不会以 0 开头。
 * 
 * 示例 1：
 * 输入：l1 = [2,4,3], l2 = [5,6,4]
 * 输出：[7,0,8]
 * 解释：342 + 465 = 807.
 * 
 * 示例 2：
 * 输入：l1 = [0], l2 = [0]
 * 输出：[0]
 * 
 * 示例 3：
 * 输入：l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
 * 输出：[8,9,9,9,0,0,0,1]
 * 
 * 提示：
 * 每个链表中的节点数在范围 [1, 100] 内
 * 0 <= Node.val <= 9
 * 题目数据保证列表表示的数字不含前导零
 */
class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(-1);
        ListNode cur = dummy;
        int t = 0;
        while (l1 != null || l2 != null || t != 0) {
            if (l1 != null) {
                t += l1.val;
                l1 = l1.next;
            }
            if (l2 != null) {
                t += l2.val;
                l2 = l2.next;
            }
            cur.next = new ListNode(t % 10);
            cur = cur.next;
            t /= 10;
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


### [5] 最长回文子串
```Java
/*
 * 给你一个字符串 s，找到 s 中最长的 回文 子串。
 * 
 * 示例 1：
 * 输入：s = "babad"
 * 输出："bab"
 * 解释："aba" 同样是符合题意的答案。
 * 
 * 示例 2：
 * 输入：s = "cbbd"
 * 输出："bb"
 * 
 * 提示：
 * 1 <= s.length <= 1000
 * s 仅由数字和英文字母组成
 */
class Solution {
    public String longestPalindrome(String s) {
        String ans = new String();
        // 枚举：以字符串的每个点为中心
        for (int i = 0; i < s.length(); i++) {
            // 最终答案（回文串）的长度只可能有两种:
            // 要么是奇数（L=i-1 R=i+1）；要么是偶数（L=i R=i+1）
            // 奇数
            int L = i - 1;
            int R = i + 1;
            while (L >= 0 && R < s.length() && s.charAt(L) == s.charAt(R)) {
                L--;
                R++;
            }
            // substring左闭右开：[beginIndex, endIndex)
            String tmp = s.substring(L + 1, R);
            if (ans.length() < tmp.length()) {
                ans = tmp;
            }
            // 偶数
            L = i;
            R = i + 1;
            while (L >= 0 && R < s.length() && s.charAt(L) == s.charAt(R)) {
                L--;
                R++;
            }
            tmp = s.substring(L + 1, R);
            if (ans.length() < tmp.length()) {
                ans = tmp;
            }
        }
        return ans;
    }
}
```



### [8] 字符串转换整数 (atoi)
```Java
/*
 * 请你来实现一个 myAtoi(string s) 函数，使其能将字符串转换成一个 32 位有符号整数。
 * 函数 myAtoi(string s) 的算法如下：
 * 
 * 空格：读入字符串并丢弃无用的前导空格（" "）
 * 符号：检查下一个字符（假设还未到字符末尾）为 '-' 还是 '+'。如果两者都不存在，则假定结果为正。
 * 转换：通过跳过前置零来读取该整数，直到遇到非数字字符或到达字符串的结尾。如果没有读取数字，则结果为0。
 * 舍入：如果整数数超过 32 位有符号整数范围 [−2^31,  2^31 − 1] ，需要截断这个整数，使其保持在这个范围内。具体来说，小于 −2^31
 * 的整数应该被舍入为 −2^31 ，大于 2^31 − 1 的整数应该被舍入为 2^31 − 1 。
 * 返回整数作为最终结果。
 * 
 * 示例 1：
 * 输入：s = "42"
 * 输出：42
 * 解释：加粗的字符串为已经读入的字符，插入符号是当前读取的字符。
 * 带下划线线的字符是所读的内容，插入符号是当前读入位置。
 * 第 1 步："42"（当前没有读入字符，因为没有前导空格）
 * ⁠        ^
 * 第 2 步："42"（当前没有读入字符，因为这里不存在 '-' 或者 '+'）
 * ⁠        ^
 * 第 3 步："42"（读入 "42"）
 * ⁠          ^
 * 
 * 示例 2：
 * 输入：s = " -042"
 * 输出：-42
 * 解释：
 * 第 1 步："   -042"（读入前导空格，但忽视掉）
 * ⁠           ^
 * 第 2 步："   -042"（读入 '-' 字符，所以结果应该是负数）
 * ⁠            ^
 * 第 3 步："   -042"（读入 "042"，在结果中忽略前导零）
 * ⁠              ^
 * 
 * 示例 3：
 * 输入：s = "1337c0d3"
 * 输出：1337
 * 解释：
 * 第 1 步："1337c0d3"（当前没有读入字符，因为没有前导空格）
 * ⁠        ^
 * 第 2 步："1337c0d3"（当前没有读入字符，因为这里不存在 '-' 或者 '+'）
 * ⁠        ^
 * 第 3 步："1337c0d3"（读入 "1337"；由于下一个字符不是一个数字，所以读入停止）
 * ⁠            ^
 * 
 * 示例 4：
 * 输入：s = "0-1"
 * 输出：0
 * 解释：
 * 第 1 步："0-1" (当前没有读入字符，因为没有前导空格)
 * ⁠        ^
 * 第 2 步："0-1" (当前没有读入字符，因为这里不存在 '-' 或者 '+')
 * ⁠        ^
 * 第 3 步："0-1" (读入 "0"；由于下一个字符不是一个数字，所以读入停止)
 * ⁠         ^
 * 
 * 示例 5：
 * 输入：s = "words and 987"
 * 输出：0
 * 解释：
 * 读取在第一个非数字字符“w”处停止。
 * 
 * 提示：
 * 0 <= s.length <= 200
 * s 由英文字母（大写和小写）、数字（0-9）、' '、'+'、'-' 和 '.' 组成
 */
class Solution {
    // Java 中，int 是 32位有符号二进制补码整数
    // 最大值：2,147,483,647 （即 2^31−1）
    // 最小值：-2,147,483,648 （即 −2^31）
    public int myAtoi(String s) {
        // 字符串长度为0
        if (s.length() == 0) {
            return 0;
        }
        // 去除前置空格
        int idx = 0;
        while (idx < s.length() && s.charAt(idx) == ' ') {
            idx++;
        }
        // 特判：如果全是空格，直接返回 0
        if (idx == s.length()) {
            return 0;
        }
        // 判断符号
        int flag = 1;
        if (s.charAt(idx) == '-') {
            flag = -1;
            idx++;
        } else if (s.charAt(idx) == '+') {
            idx++;
        }
        // 计算数字
        int num = 0;
        // 提前算好边界阈值
        int maxLimit = Integer.MAX_VALUE / 10; // 214748364
        int minLimit = Integer.MIN_VALUE / 10; // -214748364
        while (idx < s.length() && s.charAt(idx) >= '0' && s.charAt(idx) <= '9') {
            int tmp = s.charAt(idx) - '0';
            // 正数溢出判断
            if (flag == 1 && (num > maxLimit || (num == maxLimit && tmp >= 7))) {
                return Integer.MAX_VALUE;
            }
            // 负数溢出判断
            if (flag == -1 && (num > maxLimit || (num == maxLimit && tmp >= 8))) {
                return Integer.MIN_VALUE;
            }
            num = num * 10 + tmp;
            idx++;
        }
        return flag * num;
    }
}
// 正数：num * 10 + tmp > Integer.MAX_VALUE
// 正数：num > (Integer.MAX_VALUE - tmp) / 10
// 负数：(-1) × (num * 10 + tmp) < Integer.MIN_VALUE
// 负数：num * 10 + tmp > (-1) × Integer.MIN_VALUE
// 负数：num * 10 + tmp > Integer.MAX_VALUE + 1
// 负数：num > (Integer.MAX_VALUE + 1 -tmp) / 10
```



### [14] 最长公共前缀
```Java
/*
 * 编写一个函数来查找字符串数组中的最长公共前缀。
 * 如果不存在公共前缀，返回空字符串 ""。
 * 
 * 示例 1：
 * 输入：strs = ["flower","flow","flight"]
 * 输出："fl"
 * 
 * 示例 2：
 * 输入：strs = ["dog","racecar","car"]
 * 输出：""
 * 解释：输入不存在公共前缀。
 * 
 * 提示：
 * 1 <= strs.length <= 200
 * 0 <= strs[i].length <= 200
 * strs[i] 如果非空，则仅由小写英文字母组成
 */
class Solution {
    public String longestCommonPrefix(String[] strs) {
        String ans = new String();
        // 以第一个字符串为基准 , 遍历每一个字符
        for (int i = 0; i < strs[0].length(); i++) {
            char ch = strs[0].charAt(i);
            // 标记 : true为相同 false为不同
            boolean flag = true;
            // 遍历第二个以及之后的字符串
            for (int j = 1; j < strs.length; j++) {
                // 先判断边界
                if (i >= strs[j].length()) {
                    flag = false;
                    break;
                }
                // 再判断相同
                char chTemp = strs[j].charAt(i);
                if (ch != chTemp) {
                    flag = false;
                    break;
                }
            }
            // 更新答案
            if (flag)
                ans += ch;
            else
                break;
        }
        return ans;
    }
}
```

### [151] 反转字符串中的单词
```Java
/*
 * 给你一个字符串 s ，请你反转字符串中 单词 的顺序。
 * 单词 是由非空格字符组成的字符串。s 中使用至少一个空格将字符串中的 单词 分隔开。
 * 返回 单词 顺序颠倒且 单词 之间用单个空格连接的结果字符串。
 * 注意：输入字符串 s中可能会存在前导空格、尾随空格或者单词间的多个空格。
 * 返回的结果字符串中，单词间应当仅用单个空格分隔，且不包含任何额外的空格。
 * 
 * 示例 1：
 * 输入：s = "the sky is blue"
 * 输出："blue is sky the"
 * 
 * 示例 2：
 * 输入：s = "  hello world  "
 * 输出："world hello"
 * 解释：反转后的字符串中不能存在前导空格和尾随空格。
 * 
 * 示例 3：
 * 输入：s = "a good   example"
 * 输出："example good a"
 * 解释：如果两个单词间有多余的空格，反转后的字符串需要将单词间的空格减少到仅有一个。
 * 
 * 提示：
 * 1 <= s.length <= 10^4
 * s 包含英文大小写字母、数字和空格 ' '
 * s 中 至少存在一个 单词
 * 
 * 进阶：如果字符串在你使用的编程语言中是一种可变数据类型，请尝试使用 O(1) 额外空间复杂度的 原地 解法。
 */
class Solution {
    public String reverseWords(String s) {
        // 清理多余空格
        StringBuilder sb = removeSpace(s);
        // 整体翻转
        reverseLR(sb, 0, sb.length() - 1);
        // 翻转每个单词
        reverseEachWord(sb);
        return sb.toString();
    }

    // 去掉首尾空格，单词间只留一个空格
    private StringBuilder removeSpace(String s) {
        int L = 0;
        int R = s.length() - 1;
        // 跳过前导空格
        while (L <= R && s.charAt(L) == ' ') {
            L++;
        }
        // 跳过尾随空格
        while (L <= R && s.charAt(R) == ' ') {
            R--;
        }
        StringBuilder sb = new StringBuilder();
        while (L <= R) {
            char c = s.charAt(L);
            if (c != ' ') {
                sb.append(c);
            } else {
                // 遇到空格，且上一个不是空格，才加一个空格
                if (sb.charAt(sb.length() - 1) != ' ') {
                    sb.append(' ');
                }
            }
            L++;
        }
        return sb;
    }

    // 翻转 [L, R] 区间
    private void reverseLR(StringBuilder sb, int L, int R) {
        while (L < R) {
            char ch = sb.charAt(L);
            sb.setCharAt(L, sb.charAt(R));
            sb.setCharAt(R, ch);
            L++;
            R--;
        }
    }

    // 翻转每一个单词
    private void reverseEachWord(StringBuilder sb) {
        int start = 0;
        int n = sb.length();
        for (int end = 0; end <= n; end++) {
            // 遇到空格，或者走到末尾，说明一个单词结束
            if (end == n || sb.charAt(end) == ' ') {
                reverseLR(sb, start, end - 1);
                start = end + 1;
            }
        }
    }
}
```




### [415] 字符串相加
```Java
/*
 * 给定两个字符串形式的非负整数 num1 和num2 ，计算它们的和并同样以字符串形式返回。
 * 你不能使用任何內建的用于处理大整数的库（比如 BigInteger）， 也不能直接将输入的字符串转换为整数形式。
 * 
 * 示例 1：
 * 输入：num1 = "11", num2 = "123"
 * 输出："134"
 * 
 * 示例 2：
 * 输入：num1 = "456", num2 = "77"
 * 输出："533"
 * 
 * 示例 3：
 * 输入：num1 = "0", num2 = "0"
 * 输出："0"
 * 
 * 提示：
 * 1 <= num1.length, num2.length <= 10^4
 * num1 和num2 都只包含数字 0-9
 * num1 和num2 都不包含任何前导零
 */
class Solution {
    public String addStrings(String num1, String num2) {
        int i = num1.length() - 1;
        int j = num2.length() - 1;
        StringBuilder ans = new StringBuilder();
        int t = 0;
        while (i >= 0 || j >= 0) {
            int a = (i >= 0) ? num1.charAt(i) - '0' : 0;
            int b = (j >= 0) ? num2.charAt(j) - '0' : 0;
            int sum = a + b + t;
            ans.append(sum % 10);
            t = sum / 10;
            i--;
            j--;
        }
        if (t > 0)
            ans.append(t);
        return ans.reverse().toString();
    }
}
```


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


### [165] 比较版本号
```Java
/*
 * 给你两个 版本号字符串 version1 和 version2 ，请你比较它们。
 * 版本号由被点 '.' 分开的修订号组成。修订号的值 是它 转换为整数并忽略前导零。
 * 比较版本号时，请按 从左到右的顺序 依次比较它们的修订号。
 * 如果其中一个版本字符串的修订号较少，则将缺失的修订号视为 0。
 * 
 * 返回规则如下：
 * 如果 version1 < version2 返回 -1，
 * 如果 version1 > version2 返回 1，
 * 除此之外返回 0。
 * 
 * 示例 1：
 * 输入：version1 = "1.2", version2 = "1.10"
 * 输出：-1
 * 解释：
 * version1 的第二个修订号为 "2"，version2 的第二个修订号为 "10"：2 < 10，所以 version1 <
 * version2。
 * 
 * 示例 2：
 * 输入：version1 = "1.01", version2 = "1.001"
 * 输出：0
 * 解释：
 * 忽略前导零，"01" 和 "001" 都代表相同的整数 "1"。
 * 
 * 示例 3：
 * 输入：version1 = "1.0", version2 = "1.0.0.0"
 * 输出：0
 * 解释：
 * version1 有更少的修订号，每个缺失的修订号按 "0" 处理。
 * 
 * 提示：
 * 1 <= version1.length, version2.length <= 500
 * version1 和 version2 仅包含数字和 '.'
 * version1 和 version2 都是 有效版本号
 * version1 和 version2 的所有修订号都可以存储在 32 位整数 中
 */
class Solution {
    public int compareVersion(String version1, String version2) {
        String[] v1 = version1.split("\\.");
        String[] v2 = version2.split("\\.");
        int n1 = v1.length;
        int n2 = v2.length;
        for (int i = 0, j = 0; i < n1 || j < n2; i++, j++) {
            int num1 = i < n1 ? Integer.parseInt(v1[i]) : 0;
            int num2 = j < n2 ? Integer.parseInt(v2[j]) : 0;
            if (num1 < num2) {
                return -1;
            }
            if (num1 > num2) {
                return 1;
            }
        }
        return 0;
    }
}
```


### [394] 字符串解码
```Java
/*
 * 给定一个经过编码的字符串，返回它解码后的字符串。
 * 编码规则为: k[encoded_string]，表示其中方括号内部的 encoded_string 正好重复 k 次。注意 k 保证为正整数。
 * 你可以认为输入字符串总是有效的；输入字符串中没有额外的空格，且输入的方括号总是符合格式要求的。
 * 此外，你可以认为原始数据不包含数字，所有的数字只表示重复的次数 k ，例如不会出现像 3a 或 2[4] 的输入。
 * 测试用例保证输出的长度不会超过 10^5。
 * 
 * 示例 1：
 * 输入：s = "3[a]2[bc]"
 * 输出："aaabcbc"
 * 
 * 示例 2：
 * 输入：s = "3[a2[c]]"
 * 输出："accaccacc"
 * 
 * 示例 3：
 * 输入：s = "2[abc]3[cd]ef"
 * 输出："abcabccdcdcdef"
 * 
 * 示例 4：
 * 输入：s = "abc3[cd]xyz"
 * 输出："abccdcdcdxyz"
 * 
 * 提示：
 * 1 <= s.length <= 30
 * s 由小写英文字母、数字和方括号 '[]' 组成
 * s 保证是一个 有效 的输入。
 * s 中所有整数的取值范围为 [1, 300] 
 */
class Solution {
    public int idx = 0;

    public String decodeString(String s) {
        return dfs(s);
    }

    public String dfs(String s) {
        StringBuilder ans = new StringBuilder();
        int num = 0;
        while (idx < s.length()) {
            char ch = s.charAt(idx);
            idx++;
            if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
                ans.append(ch);
            } else if (ch >= '0' && ch <= '9') {
                num = num * 10 + (ch - '0');
            } else if (ch == '[') {
                // 把括号内的字符串重复 num 次
                String tmp = dfs(s);
                ans.repeat(tmp, num);
                num = 0;
            } else if (ch == ']') {
                break;
            }
        }
        return ans.toString();
    }
}
```



## 一维数组


### [15] 三数之和
```Java
/*
 * 给你一个整数数组 nums ，判断是否存在三元组 [nums[i], nums[j], nums[k]]
 * 满足 i != j、i != k 且 j != k ，同时还满足 nums[i] + nums[j] + nums[k] == 0 。
 * 请你返回所有和为 0 且不重复的三元组。
 * 注意：答案中不可以包含重复的三元组。
 * 
 * 示例 1：
 * 输入：nums = [-1,0,1,2,-1,-4]
 * 输出：[[-1,-1,2],[-1,0,1]]
 * 解释：
 * nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0 。
 * nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0 。
 * nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0 。
 * 不同的三元组是 [-1,0,1] 和 [-1,-1,2] 。
 * 注意，输出的顺序和三元组的顺序并不重要。
 * 
 * 示例 2：
 * 输入：nums = [0,1,1]
 * 输出：[]
 * 解释：唯一可能的三元组和不为 0 。
 * 
 * 示例 3：
 * 输入：nums = [0,0,0]
 * 输出：[[0,0,0]]
 * 解释：唯一可能的三元组和为 0 。
 * 
 * 提示：
 * 3 <= nums.length <= 3000
 * -10^5 <= nums[i] <= 10^5
 */
// 双指针
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        int n = nums.length;
        List<List<Integer>> ans = new ArrayList<>();
        // 排序：相同的数字聚在一起，方便后续去重
        Arrays.sort(nums);
        for (int i = 0; i < n; i++) {
            // 核心：去重
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }
            // 双指针：寻找另外两个数
            int j = i + 1;
            int k = n - 1;
            while (j < k) {
                int sum = nums[i] + nums[j] + nums[k];
                if (sum < 0) {
                    j++;
                } else if (sum == 0) {
                    // 找到答案
                    ans.add(Arrays.asList(nums[i], nums[j], nums[k]));
                    // 核心：去重
                    while (j < k && nums[j] == nums[j + 1]) {
                        j++;
                    }
                    while (j < k && nums[k] == nums[k - 1]) {
                        k--;
                    }
                    // 更新指针
                    j++;
                    k--;
                } else {
                    k--;
                }
            }
        }
        return ans;
    }
}

// 暴力(三重循环)
class SolutionTLE {
    public List<List<Integer>> threeSum(int[] nums) {
        int n = nums.length;
        List<List<Integer>> ans = new ArrayList<>();
        // 排序：相同的数字聚在一起，方便后续去重
        Arrays.sort(nums);
        for (int i = 0; i < n; i++) {
            // 核心：去重
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }
            for (int j = i + 1; j < n; j++) {
                if (j > i + 1 && nums[j] == nums[j - 1]) {
                    continue;
                }
                for (int k = j + 1; k < n; k++) {
                    if (k > j + 1 && nums[k] == nums[k - 1]) {
                        continue;
                    }
                    if (nums[i] + nums[j] + nums[k] == 0) {
                        ans.add(Arrays.asList(nums[i], nums[j], nums[k]));
                    }
                }
            }
        }
        return ans;
    }
}
```



### [31] 下一个排列
```Java
/*
 * 整数数组的一个 排列  就是将其所有成员以序列或线性顺序排列。
 * 
 * 例如，a = [1,2,3] ，以下这些都可以视作 a 的排列：[1,2,3]、[1,3,2]、[3,1,2]、[2,3,1] 。
 * 整数数组的 下一个排列 是指其整数的下一个字典序更大的排列。
 * 更正式地，如果数组的所有排列根据其字典顺序从小到大排列在一个容器中，
 * 那么数组的 下一个排列就是在这个有序容器中排在它后面的那个排列。
 * 如果不存在下一个更大的排列，那么这个数组必须重排为字典序最小的排列（即，其元素按升序排列）。
 * 
 * 例如，a = [1,2,3] 的下一个排列是 [1,3,2] 。
 * 类似地，a = [2,3,1] 的下一个排列是 [3,1,2] 。
 * 而 a = [3,2,1] 的下一个排列是 [1,2,3] ，因为 [3,2,1] 不存在一个字典序更大的排列。
 * 
 * 给你一个整数数组 nums ，找出 nums 的下一个排列。
 * 必须 原地 修改，只允许使用额外常数空间。
 * 
 * 示例 1：
 * 输入：nums = [1,2,3]
 * 输出：[1,3,2]
 * 
 * 示例 2：
 * 输入：nums = [3,2,1]
 * 输出：[1,2,3]
 * 
 * 示例 3：
 * 输入：nums = [1,1,5]
 * 输出：[1,5,1]
 * 
 * 提示：
 * 1 <= nums.length <= 100
 * 0 <= nums[i] <= 100
 */
class Solution {
    public void nextPermutation(int[] nums) {
        // 从后往前找：首个严格降序
        // 2 3 5 4 1 ----> 3 5
        // 找比当前数严格大于并且最小的那个数
        // 2 3 5 4 1 ----> 4
        // 交换两个数
        // 2 4 5 3 1 交换 3 4
        // 把后面数升序排列 这里等价于 翻转
        // 2 4 5 3 1 翻转 2 4 1 3 5
        int n = nums.length - 1;
        int k = n;
        while (k > 0 && nums[k - 1] >= nums[k]) {
            k--;
        }
        if (k == 0) {
            reverse(nums, k, n);
            return;
        }
        int t = n;
        while (nums[k - 1] >= nums[t]) {
            t--;
        }
        swap(nums, k - 1, t);
        reverse(nums, k, n);
    }

    // 翻转
    public void reverse(int[] a, int begin, int end) {
        while (begin < end) {
            int tmp = a[begin];
            a[begin] = a[end];
            a[end] = tmp;
            begin++;
            end--;
        }
    }

    // 交换
    public void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}
```

### [56] 合并区间
```Java
/*
 * 以数组 intervals 表示若干个区间的集合，其中单个区间为 intervals[i] = [starti, endi]。
 * 请你合并所有重叠的区间，并返回 一个不重叠的区间数组，该数组需恰好覆盖输入中的所有区间 。
 * 
 * 示例 1：
 * 输入：intervals = [[1,3],[2,6],[8,10],[15,18]]
 * 输出：[[1,6],[8,10],[15,18]]
 * 解释：区间 [1,3] 和 [2,6] 重叠, 将它们合并为 [1,6].
 * 
 * 示例 2：
 * 输入：intervals = [[1,4],[4,5]]
 * 输出：[[1,5]]
 * 解释：区间 [1,4] 和 [4,5] 可被视为重叠区间。
 * 
 * 示例 3：
 * 输入：intervals = [[4,7],[1,4]]
 * 输出：[[1,7]]
 * 解释：区间 [1,4] 和 [4,7] 可被视为重叠区间。
 * 
 * 提示：
 * 1 <= intervals.length <= 10^4
 * intervals[i].length == 2
 * 0 <= starti <= endi <= 10^4
 */
class Solution {
    /*
     * 1、按左端点升序
     * 2、遍历每一个区间
     * 3.1、有交集：更新右端点
     * 3.2、没交集：则保存当前区间
     */
    public int[][] merge(int[][] intervals) {
        List<int[]> ans = new ArrayList<>();
        // 按左端点升序
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
        int L = intervals[0][0];
        int R = intervals[0][1];
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] <= R) {
                // 有交集，右端点取最大值
                R = Math.max(R, intervals[i][1]);
            } else {
                // 没交集，保存当前区间
                ans.add(new int[] { L, R });
                L = intervals[i][0];
                R = intervals[i][1];
            }
        }
        // 循环结束，保存最后一组
        ans.add(new int[]{L, R});
        return ans.toArray(new int[ans.size()][2]);
    }
}
```



### [303] 区域和检索 - 数组不可变
```Java
/*
 * 给定一个整数数组  nums，处理以下类型的多个查询:
 * 计算索引 left 和 right （包含 left 和 right）之间的 nums 元素的 和 ，其中 left <= right
 * 
 * 实现 NumArray 类：
 * NumArray(int[] nums) 使用数组 nums 初始化对象
 * int sumRange(int left, int right) 返回数组 nums 中索引 left 和 right 之间的元素的 总和 ，
 * 包含 left 和 right 两点（也就是 nums[left] + nums[left + 1] + ... + nums[right] )
 * 
 * 示例 1：
 * 输入：
 * ["NumArray", "sumRange", "sumRange", "sumRange"]
 * [[[-2, 0, 3, -5, 2, -1]], [0, 2], [2, 5], [0, 5]]
 * 输出：
 * [null, 1, -1, -3]
 * 
 * 解释：
 * NumArray numArray = new NumArray([-2, 0, 3, -5, 2, -1]);
 * numArray.sumRange(0, 2); // return 1 ((-2) + 0 + 3)
 * numArray.sumRange(2, 5); // return -1 (3 + (-5) + 2 + (-1)) 
 * numArray.sumRange(0, 5); // return -3 ((-2) + 0 + 3 + (-5) + 2 + (-1))
 * 
 * 提示：
 * 1 <= nums.length <= 10^4
 * -10^5 <= nums[i] <= 10^5
 * 0 <= left <= right < nums.length
 * 最多调用 10^4 次 sumRange 方法
 */
class NumArray {

    // s[i]：nums[0]+nums[1]+...+nums[i-1]
    int[] s = new int[10005];

    public NumArray(int[] nums) {
        for (int i = 1; i <= nums.length; i++) {
            s[i] = s[i - 1] + nums[i - 1];
        }
    }

    public int sumRange(int left, int right) {
        // s[right]：nums[0]+nums[1]+...+nums[right-1]
        // s[left]： nums[0]+nums[1]+...+nums[left-1]
        return s[right + 1] - s[left];
        // nums[left]+..+nums[right]
    }
}
```



### [128] 最长连续序列
```Java
/*
 * 给定一个未排序的整数数组 nums ，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。
 * 请你设计并实现时间复杂度为 O(n) 的算法解决此问题。
 * 
 * 示例 1：
 * 输入：nums = [100,4,200,1,3,2]
 * 输出：4
 * 解释：最长数字连续序列是 [1, 2, 3, 4]。它的长度为 4。
 * 
 * 示例 2：
 * 输入：nums = [0,3,7,2,5,8,4,6,0,1]
 * 输出：9
 * 
 * 示例 3：
 * 输入：nums = [1,0,1,2]
 * 输出：3
 * 
 * 提示：
 * 0 <= nums.length <= 10^5
 * -10^9 <= nums[i] <= 10^9
 */
class Solution {
    public int longestConsecutive(int[] nums) {
        int ans = 0;
        // 存储不重复的元素
        Set<Integer> set = new HashSet<>();
        for (int i = 0; i < nums.length; i++) {
            set.add(nums[i]);
        }
        // 遍历去重后的元素
        for (int num : set) {
            // 拿到的元素必须是某段的最左边侧
            if (set.contains(num - 1) == false) {
                int left = num;
                int right = num + 1;
                while (set.contains(right)) {
                    right++;
                }
                ans = Math.max(ans, right - left);
            }
        }
        return ans;
    }
}
```




### [169] 多数元素
```Java
/*
 * 给定一个大小为 n 的数组 nums ，返回其中的多数元素。
 * 多数元素是指在数组中出现次数 大于 ⌊ n/2 ⌋ 的元素。
 * 你可以假设数组是非空的，并且给定的数组总是存在多数元素。
 * 
 * 示例 1：
 * 输入：nums = [3,2,3]
 * 输出：3
 * 
 * 示例 2：
 * 输入：nums = [2,2,1,1,1,2,2]
 * 输出：2
 * 
 * 提示：
 * n == nums.length
 * 1 <= n <= 5 * 10^4
 * -10^9 <= nums[i] <= 10^9
 * 输入保证数组中一定有一个多数元素。
 * 
 * 进阶：尝试设计时间复杂度为 O(n)、空间复杂度为 O(1) 的算法解决此问题。
 */
class Solution {
    public int majorityElement(int[] nums) {
        // 当前元素
        int ans = 0;
        // 当前元素的净个数
        int cnt = 0;
        for (int i = 0; i < nums.length; i++) {
            // 净个数为 0，说明之前的已经被完全抵消，需要更换
            if (cnt == 0) {
                ans = nums[i];
                cnt = 1;
            }
            // 净个数不为 0，比较当前元素和候选元素是否相同
            else {
                if (ans == nums[i]) {
                    cnt++;
                } else {
                    cnt--;
                }
            }

        }
        return ans;
    }
}
```



### [209] 长度最小的子数组
```Java
/*
 * 给定一个含有 n 个正整数的数组和一个正整数 target 。
 * 找出该数组中满足其总和大于等于 target 的长度最小的 子数组 [numsl, numsl+1, ..., numsr-1, numsr]
 * ，并返回其长度。如果不存在符合条件的子数组，返回 0 。
 * 
 * 示例 1：
 * 输入：target = 7, nums = [2,3,1,2,4,3]
 * 输出：2
 * 解释：子数组 [4,3] 是该条件下的长度最小的子数组。
 * 
 * 示例 2：
 * 输入：target = 4, nums = [1,4,4]
 * 输出：1
 * 
 * 示例 3：
 * 输入：target = 11, nums = [1,1,1,1,1,1,1,1]
 * 输出：0
 * 
 * 提示：
 * 1 <= target <= 10^9
 * 1 <= nums.length <= 10^5
 * 1 <= nums[i] <= 10^4
 * 
 * 进阶：
 * 如果你已经实现 O(n) 时间复杂度的解法, 请尝试设计一个 O(n log(n)) 时间复杂度的解法。
 */
class Solution {
    // 双指针
    public int minSubArrayLen(int target, int[] nums) {
        int ans = 0x3f3f3f3f;
        int sum = 0;
        // 遍历（移动右指针）
        for (int i = 0, j = 0; i < nums.length; i++) {
            sum += nums[i];
            // 更新左指针
            while (sum - nums[j] >= target) {
                sum -= nums[j];
                j++;
            }
            // 更新答案
            if (sum >= target) {
                ans = Integer.min(ans, i - j + 1);
            }
        }
        return ans == 0x3f3f3f3f ? 0 : ans;
    }
}
```











### [283] 移动零
```Java
/*
 * 给定一个数组 nums，编写一个函数将所有 0 移动到数组的末尾，同时保持非零元素的相对顺序。
 * 请注意 ，必须在不复制数组的情况下原地对数组进行操作。
 * 
 * 示例 1:
 * 输入: nums = [0,1,0,3,12]
 * 输出: [1,3,12,0,0]
 * 
 * 示例 2:
 * 输入: nums = [0]
 * 输出: [0]
 * 
 * 提示:
 * 1 <= nums.length <= 10^4
 * -2^31 <= nums[i] <= 2^31 - 1
 * 进阶：你能尽量减少完成的操作次数吗？
 */
class Solution {
    public void moveZeroes(int[] nums) {
        int idx = 0;
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            if (nums[i] != 0) {
                nums[idx] = nums[i];
                idx++;
            }
        }
        while (idx < n) {
            nums[idx] = 0;
            idx++;
        }
    }
}
```





## 二维数组

### [48] 旋转图像
```Java
/*
 * 给定一个 n × n 的二维矩阵 matrix 表示一个图像。请你将图像顺时针旋转 90 度。
 * 你必须在 原地 旋转图像，这意味着你需要直接修改输入的二维矩阵。请不要 使用另一个矩阵来旋转图像。
 * 
 * 示例 1：
 * 输入：matrix = [[1,2,3],[4,5,6],[7,8,9]]
 * 输出：[[7,4,1],[8,5,2],[9,6,3]]
 * 
 * 示例 2：
 * 输入：matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]
 * 输出：[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]
 * 
 * 提示：
 * n == matrix.length == matrix[i].length
 * 1 <= n <= 20
 * -1000 <= matrix[i][j] <= 1000
 */

class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        // 沿着对角线翻转
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = tmp;
            }
        }
        // 沿着中垂线翻转
        for (int i = 0; i < n; i++) {
            int L = 0;
            int R = n - 1;
            while (L < R) {
                int tmp = matrix[i][L];
                matrix[i][L] = matrix[i][R];
                matrix[i][R] = tmp;
                L++;
                R--;
            }
        }
    }
}
```

### [54] 螺旋矩阵
```Java
/*
 * 给你一个 m 行 n 列的矩阵 matrix ，请按照 顺时针螺旋顺序 ，返回矩阵中的所有元素。
 * 
 * 示例 1：
 * 输入：matrix = [[1,2,3],[4,5,6],[7,8,9]]
 * 输出：[1,2,3,6,9,8,7,4,5]
 * 
 * 示例 2：
 * 输入：matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
 * 输出：[1,2,3,4,8,12,11,10,9,5,6,7]
 * 
 * 提示：
 * m == matrix.length
 * n == matrix[i].length
 */
import java.util.*;

class Solution {
    public static final int N = 15;
    int[] dx = { 0, 1, 0, -1 };
    int[] dy = { 1, 0, -1, 0 };

    public List<Integer> spiralOrder(int[][] matrix) {
        int n = matrix.length;
        int m = matrix[0].length;
        List<Integer> ans = new ArrayList<>();
        boolean[][] flag = new boolean[N][N];
        int x = 0;
        int y = 0;
        int d = 0;
        for (int i = 0; i < n * m; i++) {
            ans.add(matrix[x][y]);
            flag[x][y] = true;
            int xx = x + dx[d];
            int yy = y + dy[d];
            if (xx < 0 || xx >= n || yy < 0 || yy >= m || flag[xx][yy]) {
                d = (d + 1) % 4;
                xx = x + dx[d];
                yy = y + dy[d];
            }
            x = xx;
            y = yy;
        }
        return ans;
    }
}
```


## 链表

### [146] LRU 缓存
```Java
/*
 * 请你设计并实现一个满足  LRU (最近最少使用) 缓存 约束的数据结构。
 * 
 * 实现 LRUCache 类：
 * LRUCache(int capacity) 以 正整数 作为容量 capacity 初始化 LRU 缓存
 * int get(int key) 如果关键字 key 存在于缓存中，则返回关键字的值，否则返回 -1 。
 * void put(int key, int value) 如果关键字 key 已经存在，则变更其数据值 value ；如果不存在，则向缓存中插入该组
 * key-value 。如果插入操作导致关键字数量超过 capacity ，则应该 逐出 最久未使用的关键字。
 * 
 * 函数 get 和 put 必须以 O(1) 的平均时间复杂度运行。
 * 
 * 示例：
 * 输入
 * ["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
 * [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
 * 输出
 * [null, null, null, 1, null, -1, null, -1, 3, 4]
 * 
 * 解释
 * LRUCache lRUCache = new LRUCache(2);
 * lRUCache.put(1, 1); // 缓存是 {1=1}
 * lRUCache.put(2, 2); // 缓存是 {1=1, 2=2}
 * lRUCache.get(1);    // 返回 1
 * lRUCache.put(3, 3); // 该操作会使得关键字 2 作废，缓存是 {1=1, 3=3}
 * lRUCache.get(2);    // 返回 -1 (未找到)
 * lRUCache.put(4, 4); // 该操作会使得关键字 1 作废，缓存是 {4=4, 3=3}
 * lRUCache.get(1);    // 返回 -1 (未找到)
 * lRUCache.get(3);    // 返回 3
 * lRUCache.get(4);    // 返回 4
 * 
 * 提示：
 * 1 <= capacity <= 3000
 * 0 <= key <= 10000
 * 0 <= value <= 10^5
 * 最多调用 2 * 10^5 次 get 和 put
 */
import java.util.*;
// 双链表实现队列 , (新)L----R(旧) + 哈希表实现值和节点的映射
class LRUCache {

    // 双链表中的每一个节点
    class Node {
        int key, val;
        Node left, right;

        Node() {
        }

        Node(int key, int val) {
            this.key = key;
            this.val = val;
            this.left = null;
            this.right = null;
        }
    }

    // 声明双向链表左右节点
    Node L, R;
    // 声明哈希表
    HashMap<Integer, Node> hashMap;
    // 声明缓存的最大容量
    int n;

    // 以正整数作为容量 capacity 初始化 LRU 缓存
    public LRUCache(int capacity) {
        // 初始化双向链表左右节点
        L = new Node(-1, -1);
        R = new Node(-1, -1);
        L.right = R;
        R.left = L;
        // 初始化哈希表
        hashMap = new HashMap<>();
        // 初始化缓存的最大容量
        n = capacity;
    }

    // 如果关键字 key 存在于缓存中，则返回关键字的值，否则返回 -1
    public int get(int key) {
        // 存在
        if (hashMap.containsKey(key)) {
            // 获取当前节点
            Node node = hashMap.get(key);
            // 删除后重新插入
            delete(node);
            insert(node);
            // 返回节点对应的值
            return node.val;
        }
        // 不存在
        return -1;
    }

    // 如果关键字 key 已存在，则变更其数据值 value ; 如果不存在，则向缓存中插入该组
    public void put(int key, int value) {
        // 存在
        if (hashMap.containsKey(key)) {
            // 获取当前节点
            Node node = hashMap.get(key);
            // 变更其数据值
            node.val = value;
            // 删除后重新插入
            delete(node);
            insert(node);
        }
        // 不存在
        else {
            // 如果缓存已满 , 在右侧删除节点(出队)
            if (hashMap.size() == n) {
                Node nodeTmp = R.left;
                int keyTmp = R.left.key;
                delete(nodeTmp);
                // 注意 : 哈希表中也要删除!!!
                hashMap.remove(keyTmp);
            }
            // 创建新节点
            Node node = new Node(key, value);
            // 向缓存中插入该组
            insert(node);
            // 注意 : 哈希表中也要插入!!!
            hashMap.put(key, node);
        }
    }

    // 删除指定节点
    public void delete(Node node) {
        node.left.right = node.right;
        node.right.left = node.left;
    }

    // 在左侧插入指定节点(入队)
    public void insert(Node node) {
        node.left = L;
        node.right = L.right;
        L.right.left = node;
        L.right = node;
    }
}
```


### [21] 合并两个有序链表
```Java
/*
 * 将两个升序链表合并为一个新的 升序 链表并返回。
 * 新链表是通过拼接给定的两个链表的所有节点组成的。 
 * 
 * 示例 1：
 * 输入：l1 = [1,2,4], l2 = [1,3,4]
 * 输出：[1,1,2,3,4,4]
 * 
 * 示例 2：
 * 输入：l1 = [], l2 = []
 * 输出：[]
 * 
 * 示例 3：
 * 输入：l1 = [], l2 = [0]
 * 输出：[0]
 * 
 * 提示：
 * 两个链表的节点数目范围是 [0, 50]
 * -100 
 * l1 和 l2 均按 非递减顺序 排列
 */
class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // 创建一个节点（ans），它的 next 指向最终结果的头节点
        ListNode ans = new ListNode(-1, null);
        // cur 负责游走和拼接节点
        ListNode cur = ans;
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                cur.next = list1;
                list1 = list1.next;
            }
            else {
                cur.next = list2;
                list2 = list2.next;
            }
            // 移动结果链表的指针
            cur = cur.next;
        }
        // 循环结束后，将剩余的链表直接接到末尾
        cur.next = (list1 == null) ? list2 : list1;
        // 返回节点的下一个节点，即真正的头节点
        return ans.next;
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

### [876] 链表的中间结点
```Java
/*
 * 给你单链表的头结点 head ，请你找出并返回链表的中间结点。
 * 如果有两个中间结点，则返回第二个中间结点。
 * 
 * 示例 1：
 * 输入：head = [1,2,3,4,5]
 * 输出：[3,4,5]
 * 解释：链表只有一个中间结点，值为 3 。
 * 
 * 示例 2：
 * 输入：head = [1,2,3,4,5,6]
 * 输出：[4,5,6]
 * 解释：该链表有两个中间结点，值分别为 3 和 4 ，返回第二个结点。
 * 
 * 提示：
 * 链表的结点数范围是 [1, 100]
 * 1 <= Node.val <= 100
 */
class Solution {
    public ListNode middleNode(ListNode head) {
        int n = 0;
        ListNode p = head;
        while (p != null) {
            n++;
            p = p.next;
        }
        ListNode slow = head;
        ListNode fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        if (n % 2 == 1)
            return slow;
        else
            return slow.next;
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



### [24] 两两交换链表中的节点
```Java
/*
 * 给你一个链表，两两交换其中相邻的节点，并返回交换后链表的头节点。
 * 你必须在不修改节点内部的值的情况下完成本题（即，只能进行节点交换）。
 * 
 * 示例 1：
 * 输入：head = [1,2,3,4]
 * 输出：[2,1,4,3]
 * 
 * 示例 2：
 * 输入：head = []
 * 输出：[]
 * 
 * 示例 3：
 * 输入：head = [1]
 * 输出：[1]
 * 
 * 提示：
 * 链表中节点的数目在范围 [0, 100] 内
 * 0 <= Node.val <= 100
 */
class Solution {
    public ListNode swapPairs(ListNode head) {
        ListNode dummy = new ListNode(-1, head);
        for (ListNode p = dummy; p.next != null && p.next.next != null;p=p.next.next) {
            ListNode a = p.next;
            ListNode b = p.next.next;
            p.next=b;
            a.next=b.next;
            b.next=a;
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



### [160] 相交链表
```Java
/*
 * 给你两个单链表的头节点 headA 和 headB ，请你找出并返回两个单链表相交的起始节点。
 * 如果两个链表不存在相交节点，返回 null 。
 * 
 * 图示两个链表在节点 c1 开始相交：
 * 题目数据 保证 整个链式结构中不存在环。
 * 注意，函数返回结果后，链表必须 保持其原始结构 。
 * 自定义评测：
 * 评测系统 的输入如下（你设计的程序 不适用 此输入）：
 * intersectVal - 相交的起始节点的值。如果不存在相交节点，这一值为 0
 * listA - 第一个链表
 * listB - 第二个链表
 * skipA - 在 listA 中（从头节点开始）跳到交叉节点的节点数
 * skipB - 在 listB 中（从头节点开始）跳到交叉节点的节点数
 * 评测系统将根据这些输入创建链式数据结构，并将两个头节点 headA 和 headB 传递给你的程序。
 * 如果程序能够正确返回相交节点，那么你的解决方案将被视作正确答案 。
 * 
 * 示例 1：
 * 输入：intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5], skipA = 2,
 * skipB = 3
 * 输出：Intersected at '8'
 * 解释：相交节点的值为 8 （注意，如果两个链表相交则不能为 0）。
 * 从各自的表头开始算起，链表 A 为 [4,1,8,4,5]，链表 B 为 [5,6,1,8,4,5]。
 * 在 A 中，相交节点前有 2 个节点；在 B 中，相交节点前有 3 个节点。
 * — 请注意相交节点的值不为 1，因为在链表 A 和链表 B 之中值为 1 的节点 (A 中第二个节点和 B 中第三个节点)
 * 是不同的节点。换句话说，它们在内存中指向两个不同的位置，而链表 A 和链表 B 中值为 8 的节点 (A 中第三个节点，B 中第四个节点)
 * 在内存中指向相同的位置。
 * 
 * 示例 2：
 * 输入：intersectVal = 2, listA = [1,9,1,2,4], listB = [3,2,4], skipA = 3, skipB
 * = 1
 * 输出：Intersected at '2'
 * 解释：相交节点的值为 2 （注意，如果两个链表相交则不能为 0）。
 * 从各自的表头开始算起，链表 A 为 [1,9,1,2,4]，链表 B 为 [3,2,4]。
 * 在 A 中，相交节点前有 3 个节点；在 B 中，相交节点前有 1 个节点。
 * 
 * 示例 3：
 * 输入：intersectVal = 0, listA = [2,6,4], listB = [1,5], skipA = 3, skipB = 2
 * 输出：No intersection
 * 解释：从各自的表头开始算起，链表 A 为 [2,6,4]，链表 B 为 [1,5]。
 * 由于这两个链表不相交，所以 intersectVal 必须为 0，而 skipA 和 skipB 可以是任意值。
 * 这两个链表不相交，因此返回 null 。
 * 
 * 提示：
 * listA 中节点数目为 m
 * listB 中节点数目为 n
 * 1 <= m, n <= 3 * 10^4
 * 1 <= Node.val <= 10^5
 * 0 <= skipA <= m
 * 0 <= skipB <= n
 * 如果 listA 和 listB 没有交点，intersectVal 为 0
 * 如果 listA 和 listB 有交点，intersectVal == listA[skipA] == listB[skipB]
 * 
 * 进阶：你能否设计一个时间复杂度 O(m + n) 、仅用 O(1) 内存的解决方案？
 * 
 */
class Solution {
    public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
        ListNode A = headA, B = headB;
        while (A != B) {
            // 如果 A 走到 null，就跳到 headB；否则继续走
            A = (A == null) ? headB : A.next;
            // 如果 B 走到 null，就跳到 headA；否则继续走
            B = (B == null) ? headA : B.next;
        }
        // 相遇点即为交点；如果都走到 null，说明无交点，返回 null
        return A;
    }
}
class ListNode {
    int val;
    ListNode next;

    ListNode(int x) {
        val = x;
        next = null;
    }
}
```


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
 * 给你单链表的头指针 head 和两个整数 left 和 right 。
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

### [234] 回文链表
```Java
/*
 * 给你一个单链表的头节点 head ，请你判断该链表是否为回文链表。
 * 如果是，返回 true ；否则，返回 false 。
 * 
 * 示例 1：
 * 输入：head = [1,2,2,1]
 * 输出：true
 * 
 * 示例 2：
 * 输入：head = [1,2]
 * 输出：false
 * 
 * 提示：
 * 链表中节点数目在范围[1, 10^5] 内
 * 0 <= Node.val <= 9
 * 
 * 进阶：你能否用 O(n) 时间复杂度和 O(1) 空间复杂度解决此题？
 */
class Solution {
    public boolean isPalindrome(ListNode head) {
        // 计算整个链表长度
        int n = 0;
        ListNode t = head;
        while (t != null) {
            t = t.next;
            n++;
        }
        // 特判
        if (n <= 1) {
            return true;
        }
        // 前半段：n-half
        // 后半段：half
        // 找到后半段的头结点
        int half = n / 2;
        ListNode a = head;
        for (int i = 0; i < n - half; i++) {
            a = a.next;
        }
        // 后半段翻转
        ListNode b = a.next;
        for (int i = 0; i < half - 1; i++) {
            ListNode c = b.next;
            b.next = a;
            a = b;
            b = c;
        }
        ListNode tail = a;
        // 前半段和后半段是否相等
        boolean ans = true;
        ListNode L = head;
        ListNode R = tail;
        for (int i = 0; i < half; i++) {
            if (L.val != R.val) {
                ans = false;
                break;
            }
            L = L.next;
            R = R.next;
        }
        // 后半段再次翻转(还原)
        a = tail;
        b = a.next;
        for (int i = 0; i < half - 1; i++) {
            ListNode c = b.next;
            b.next = a;
            a = b;
            b = c;
        }
        tail.next = null;
        // 返回答案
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


### [143] 重排链表
![重排链表](20261120001.png)
```Java
/*
 * 给定一个单链表 L 的头节点 head ，单链表 L 表示为：
 * L0 → L1 → … → Ln - 1 → Ln
 * 请将其重新排列后变为：
 * L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …
 * 不能只是单纯的改变节点内部的值，而是需要实际的进行节点交换。
 * 
 * 示例 1：
 * 输入：head = [1,2,3,4]
 * 输出：[1,4,2,3]
 * 
 * 示例 2：
 * 输入：head = [1,2,3,4,5]
 * 输出：[1,5,2,4,3]
 * 
 * 提示：
 * 链表的长度范围为 [1, 5 * 10^4]
 * 1 <= node.val <= 1000
 */
class Solution {
    // 寻找链表中点 + 链表的翻转 + 链表的合并
    public void reorderList(ListNode head) {
        // 寻找链表中点（偶数链表指向靠左的那个节点）
        ListNode slow = head;
        ListNode fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        // 切断前半段和后半段
        ListNode headNew = slow.next;
        slow.next = null;
        // 接下来翻转后半段的所有节点
        ListNode cur = headNew;
        ListNode pre = null;
        while (cur != null) {
            ListNode tmp = cur.next;
            cur.next = pre;
            pre = cur;
            cur = tmp;
        }
        // 此时 pre 是后半段翻转后的头节点（也就是原链表的尾节点）
        // 交叉合并两段链表（后半段长度必然小于或等于前半段）
        ListNode p1 = head;
        ListNode p2 = pre;
        while (p2 != null) {
            ListNode tmp1 = p1.next;
            ListNode tmp2 = p2.next;
            p1.next = p2;
            p2.next = tmp1;
            p1 = tmp1;
            p2 = tmp2;
        }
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


### [148] 排序链表
![排序链表](20261122001.png)
```Java
/*
 * 给你链表的头结点 head ，请将其按 升序 排列并返回 排序后的链表 。
 * 
 * 示例 1：
 * 输入：head = [4,2,1,3]
 * 输出：[1,2,3,4]
 * 
 * 示例 2：
 * 输入：head = [-1,5,3,4,0]
 * 输出：[-1,0,3,4,5]
 * 
 * 示例 3：
 * 输入：head = []
 * 输出：[]
 * 
 * 提示：
 * 链表中节点的数目在范围 [0, 5 * 10^4] 内
 * -10^5 <= Node.val <= 10^5
 * 
 * 进阶：你可以在 O(n log n) 时间复杂度和常数级空间复杂度下，对链表进行排序吗？
 */
class Solution {
    public ListNode sortList(ListNode head) {
        int n = 0;
        for (ListNode p = head; p != null; p = p.next) {
            n++;
        }
        ListNode dummy = new ListNode(-1, head);
        for (int step = 1; step < n; step *= 2) {
            // 链表的真实头节点已经变成了 dummy.next
            ListNode pre = dummy;
            ListNode cur = dummy.next;
            while (cur != null) {
                ListNode head1 = cur;
                for (int i = 1; i < step && cur != null && cur.next != null; i++) {
                    cur = cur.next;
                }
                ListNode head2 = cur.next;
                cur.next = null;
                cur = head2;
                for (int i = 1; i < step && cur != null && cur.next != null; i++) {
                    cur = cur.next;
                }
                // 记录下一轮要处理的起点
                ListNode tmp = null;
                if (cur != null) {
                    tmp = cur.next;
                    cur.next = null;
                }
                cur = tmp;
                while (head1 != null && head2 != null) {
                    if (head1.val <= head2.val) {
                        pre.next = head1;
                        head1 = head1.next;
                        pre = pre.next;
                    } else {
                        pre.next = head2;
                        head2 = head2.next;
                        pre = pre.next;
                    }
                }
                if (head1 != null) {
                    pre.next = head1;
                }
                if (head2 != null) {
                    pre.next = head2;
                }
                // 把 pre 移到当前合并好的链表的尾部
                while (pre.next != null) {
                    pre = pre.next;
                }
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


### [19] 删除链表的倒数第 N 个结点
```Java
/*
 * 给你一个链表，删除链表的倒数第 n 个结点，并且返回链表的头结点。
 * 
 * 示例 1：
 * 输入：head = [1,2,3,4,5], n = 2
 * 输出：[1,2,3,5]
 * 
 * 示例 2：
 * 输入：head = [1], n = 1
 * 输出：[]
 * 
 * 示例 3：
 * 输入：head = [1,2], n = 1
 * 输出：[1]
 * 
 * 提示：
 * 链表中结点的数目为 sz
 * 1 <= sz <= 30
 * 0 <= Node.val <= 100
 * 1 <= n <= sz
 * 
 * 进阶：你能尝试使用一趟扫描实现吗？
 */
class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        // 虚拟头结点
        ListNode dummy = new ListNode(-1, head);
        int len = 0;
        ListNode p = head;
        while (p != null) {
            len++;
            p = p.next;
        }
        // 删除倒数第n个点 等价于 删除正数第 len-n+1 个点
        // 它的前驱为:正数第 len-n 个点
        p = dummy;
        for (int i = 0; i < len - n; i++) {
            p = p.next;
        }
        // 执行删除操作
        p.next = p.next.next;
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

### [141] 环形链表
```Java
/*
 * 给你一个链表的头节点 head ，判断链表中是否有环。
 * 如果链表中有某个节点，可以通过连续跟踪 next 指针再次到达，则链表中存在环。
 * 为了表示给定链表中的环，评测系统内部使用整数 pos来表示链表尾连接到链表中的位置（索引从 0 开始）。
 * 注意：pos 不作为参数进行传递 。仅仅是为了标识链表的实际情况。
 * 如果链表中存在环 ，则返回 true 。 否则，返回 false 。
 * 
 * 示例 1：
 * 输入：head = [3,2,0,-4], pos = 1
 * 输出：true
 * 解释：链表中有一个环，其尾部连接到第二个节点。
 * 
 * 示例 2：
 * 输入：head = [1,2], pos = 0
 * 输出：true
 * 解释：链表中有一个环，其尾部连接到第一个节点。
 * 
 * 示例 3：
 * 输入：head = [1], pos = -1
 * 输出：false
 * 解释：链表中没有环。
 * 
 * 提示：
 * 链表中节点的数目范围是 [0, 10^4]
 * -10^5 <= Node.val <= 10^5
 * pos 为 -1 或者链表中的一个 有效索引 。
 * 
 * 进阶：你能用 O(1)（即，常量）内存解决此问题吗？
 */
class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode L = head, R = head;
        // 常用循环条件：快指针和快指针的下一个节点都不为空
        while (R != null && R.next != null) {
            L = L.next; // 慢指针走一步
            R = R.next.next; // 快指针走两步
            // 相遇则有环
            if (L == R)
                return true;

        }
        // 快指针到达末尾，无环
        return false;
    }
}

class ListNode {
    int val;
    ListNode next;

    ListNode(int x) {
        val = x;
        next = null;
    }
}
```

### [142] 环形链表 II
```Java
/*
 * 给定一个链表的头节点  head ，返回链表开始入环的第一个节点。 如果链表无环，则返回 null。
 * 如果链表中有某个节点，可以通过连续跟踪 next 指针再次到达，则链表中存在环。 
 * 为了表示给定链表中的环，评测系统内部使用整数 pos 来表示链表尾连接到链表中的位置（索引从 0 开始）。
 * 如果 pos 是 -1，则在该链表中没有环。
 * 注意：pos 不作为参数进行传递，仅仅是为了标识链表的实际情况。
 * 不允许修改 链表。
 * 
 * 示例 1：
 * 输入：head = [3,2,0,-4], pos = 1
 * 输出：返回索引为 1 的链表节点
 * 解释：链表中有一个环，其尾部连接到第二个节点。
 * 
 * 示例 2：
 * 输入：head = [1,2], pos = 0
 * 输出：返回索引为 0 的链表节点
 * 解释：链表中有一个环，其尾部连接到第一个节点。
 * 
 * 示例 3：
 * 输入：head = [1], pos = -1
 * 输出：返回 null
 * 解释：链表中没有环。
 * 
 * 提示：
 * 链表中节点的数目范围在范围 [0, 10^4] 内
 * -10^5 <= Node.val <= 10^5
 * pos 的值为 -1 或者链表中的一个有效索引
 * 
 * 进阶：你是否可以使用 O(1) 空间解决此题？
 */
class Solution {
    public ListNode detectCycle(ListNode head) {
        ListNode L = head, R = head;
        // 常用循环条件：快指针和快指针的下一个节点都不为空
        while (R != null && R.next != null) {
            L = L.next; // 慢指针走一步
            R = R.next.next; // 快指针走两步
            // 相遇则有环
            if (L == R) {
                L = head;
                while (L != R) {
                    L = L.next;
                    R = R.next;
                }
                return L;
            }
        }
        // 快指针到达末尾，无环
        return null;
    }
}

class ListNode {
    int val;
    ListNode next;

    ListNode(int x) {
        val = x;
        next = null;
    }
}
```


## 栈


### [155] 最小栈
```Java
/*
 * 设计一个支持 push ，pop ，top 操作，并能在常数时间内检索到最小元素的栈。
 * 
 * 实现 MinStack 类:
 * MinStack() 初始化堆栈对象。
 * void push(int value) 将元素 value 推入堆栈。
 * void pop() 删除堆栈顶部的元素。
 * int top() 获取堆栈顶部的元素。
 * int getMin() 获取堆栈中的最小元素。
 * 
 * 示例 1:
 * 输入：
 * ["MinStack","push","push","push","getMin","pop","top","getMin"]
 * [[],[-2],[0],[-3],[],[],[],[]]
 * 输出：
 * [null,null,null,null,-3,null,0,-2]
 * 
 * 解释：
 * MinStack minStack = new MinStack();
 * minStack.push(-2);
 * minStack.push(0);
 * minStack.push(-3);
 * minStack.getMin();   --> 返回 -3.
 * minStack.pop();
 * minStack.top();      --> 返回 0.
 * minStack.getMin();   --> 返回 -2.
 * 
 * 提示：
 * -2^31 <= val <= 2^31 - 1
 * pop、top 和 getMin 操作总是在 非空栈 上调用
 * push, pop, top, and getMin最多被调用 3 * 10^4 次
 */
class MinStack {
    // minStk 等价于遍历 stk 所有元素，把升序的数字都删除掉，留下一个从栈底到栈顶降序的栈
    private Stack<Integer> stk;
    private Stack<Integer> minStk;

    public MinStack() {
        stk = new Stack<>();
        minStk = new Stack<>();
    }

    public void push(int value) {
        if (stk.empty()) {
            stk.push(value);
            minStk.push(value);
        } else {
            stk.push(value);
            int num = minStk.peek();
            if (value <= num) {
                minStk.push(value);
            }
        }
    }

    public void pop() {
        int num = stk.pop();
        if (num == minStk.peek()) {
            minStk.pop();
        }
    }

    public int top() {
        return stk.peek();
    }

    public int getMin() {
        return minStk.peek();
    }
}
```


### [20] 有效的括号
```Java
/*
 * 给定一个只包括 '('，')'，'{'，'}'，'['，']' 的字符串 s ，判断字符串是否有效。
 * 
 * 有效字符串需满足：
 * 左括号必须用相同类型的右括号闭合。
 * 左括号必须以正确的顺序闭合。
 * 每个右括号都有一个对应的相同类型的左括号。
 * 
 * 示例 1：
 * 输入：s = "()"
 * 输出：true
 * 
 * 示例 2：
 * 输入：s = "()[]{}"
 * 输出：true
 * 
 * 示例 3：
 * 输入：s = "(]"
 * 输出：false
 * 
 * 示例 4：
 * 输入：s = "([])"
 * 输出：true
 * 
 * 示例 5：
 * 输入：s = "([)]"
 * 输出：false
 * 
 * 提示：
 * 1 <= s.length <= 10^4
 * s 仅由括号 '()[]{}' 组成
 */
class Solution {
    public boolean isValid(String s) {
        Stack<Character> stk = new Stack<>();
        // 遍历字符串
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            // 左括号 , 直接进栈
            if (ch == '(' || ch == '[' || ch == '{') {
                stk.push(ch);
            }
            // 否则就是右括号 : s 仅由括号 '()[]{}' 组成
            else {
                // 栈不为空并且与左括号匹配 , 出栈
                if (!stk.empty() && Math.abs(ch - stk.peek()) <= 2)
                    stk.pop();
                // 否则不匹配 , 返回错误
                else
                    return false;
            }
        }
        // 栈为空 , 返回true
        // 栈不为空 , 返回false
        return stk.empty();
    }
}
/*
 * ASCII :
 * ( 40
 * ) 41
 * [ 91
 * ] 93
 * { 123
 * } 125
 * 
 * new Stack<>() :
 * push(E item) 将元素压入栈顶 O(1) 返回压入的元素
 * pop() 移除并返回栈顶元素 O(1) 栈顶元素（栈为空时抛出异常）
 * peek() 查看栈顶元素，但不移除 O(1) 栈顶元素（栈为空时抛出异常）
 * empty() 判断栈是否为空 O(1) boolean (true/false)
 * search(Object o) 返回元素在栈中的位置（从栈顶往下数，1-based） O(N) int (找不到返回 -1)
 * size() 返回栈中元素个数 O(1) int
 */
```

### [232] 用栈实现队列
```Java
/*
 * 请你仅使用两个栈实现先入先出队列。
 * 队列应当支持一般队列支持的所有操作（push、pop、peek、empty）：
 * 
 * 实现 MyQueue 类：
 * void push(int x) 将元素 x 推到队列的末尾
 * int pop() 从队列的开头移除并返回元素
 * int peek() 返回队列开头的元素
 * boolean empty() 如果队列为空，返回 true ；否则，返回 false
 * 
 * 说明：
 * 你 只能 使用标准的栈操作 —— 也就是只有 push to top, peek/pop from top, size, 和 is empty
 * 操作是合法的。
 * 你所使用的语言也许不支持栈。你可以使用 list 或者 deque（双端队列）来模拟一个栈，只要是标准的栈操作即可。
 * 
 * 示例 1：
 * 输入：
 * ["MyQueue", "push", "push", "peek", "pop", "empty"]
 * [[], [1], [2], [], [], []]
 * 输出：
 * [null, null, null, 1, 1, false]
 * 解释：
 * MyQueue myQueue = new MyQueue();
 * myQueue.push(1); // queue is: [1]
 * myQueue.push(2); // queue is: [1, 2] (leftmost is front of the queue)
 * myQueue.peek(); // return 1
 * myQueue.pop(); // return 1, queue is [2]
 * myQueue.empty(); // return false
 * 
 * 提示：
 * 1 <= x <= 9
 * 最多调用 100 次 push、pop、peek 和 empty
 * 假设所有操作都是有效的 （例如，一个空的队列不会调用 pop 或者 peek 操作）
 * 
 * 进阶：
 * 你能否实现每个操作均摊时间复杂度为 O(1) 的队列？换句话说，执行 n 个操作的总时间复杂度为 O(n) ，即使其中一个操作可能花费较长时间。
 */
class MyQueue {

    // 真正存元素的栈
    Stack<Integer> stk = new Stack<>();
    // 用来缓存元素的栈
    Stack<Integer> tmp = new Stack<>();

    public MyQueue() {
        stk.clear();
        tmp.clear();
    }

    public void push(int x) {
        stk.add(x);
    }

    public int pop() {
        while (!stk.empty()) {
            Integer x = stk.pop();
            tmp.add(x);
        }
        int ans = tmp.pop();
        while (!tmp.empty()) {
            Integer x = tmp.pop();
            stk.add(x);
        }
        return ans;
    }

    public int peek() {
        while (!stk.empty()) {
            Integer x = stk.pop();
            tmp.add(x);
        }
        int ans = tmp.peek();
        while (!tmp.empty()) {
            Integer x = tmp.pop();
            stk.add(x);
        }
        return ans;
    }

    public boolean empty() {
        return stk.empty();
    }
}
```

### [224] 基本计算器
### [227] 基本计算器 II
```Java
/*
 * [224] 基本计算器
 * 给你一个字符串表达式 s ，请你实现一个基本计算器来计算并返回它的值。
 * 注意:不允许使用任何将字符串作为数学表达式计算的内置函数，比如 eval() 。
 * 
 * 示例 1：
 * 输入：s = "1 + 1"
 * 输出：2
 * 
 * 示例 2：
 * 输入：s = " 2-1 + 2 "
 * 输出：3
 * 
 * 示例 3：
 * 输入：s = "(1+(4+5+2)-3)+(6+8)"
 * 输出：23
 * 
 * 提示：
 * 1 <= s.length <= 3 * 10^5
 * s 由数字、'+'、'-'、'('、')'、和 ' ' 组成
 * s 表示一个有效的表达式
 * '+' 不能用作一元运算(例如， "+1" 和 "+(2 + 3)" 无效)
 * '-' 可以用作一元运算(即 "-1" 和 "-(2 + 3)" 是有效的)
 * 输入中不存在两个连续的操作符
 * 每个数字和运行的计算将适合于一个有符号的 32位 整数
 * 
 * 
 * [227] 基本计算器 II
 * 给你一个字符串表达式 s ，请你实现一个基本计算器来计算并返回它的值。
 * 整数除法仅保留整数部分。
 * 你可以假设给定的表达式总是有效的。所有中间结果将在 [-2^31, 2^31 - 1] 的范围内。
 * 注意：不允许使用任何将字符串作为数学表达式计算的内置函数，比如 eval() 。
 * 
 * 示例 1：
 * 输入：s = "3+2*2"
 * 输出：7
 * 
 * 示例 2：
 * 输入：s = " 3/2 "
 * 输出：1
 * 
 * 示例 3：
 * 输入：s = " 3+5 / 2 "
 * 输出：5
 * 
 * 提示：
 * 1 <= s.length <= 3 * 10^5
 * s 由整数和算符 ('+', '-', '*', '/') 组成，中间由一些空格隔开
 * s 表示一个有效表达式
 * 表达式中的所有整数都是非负整数，且在范围 [0, 2^31 - 1] 内
 * 题目数据 保证 答案是一个 32-bit 整数
 */
class Solution {
    Map<Character, Integer> map = new HashMap<>() {
        {
            put('-', 1);
            put('+', 1);
            put('*', 2);
            put('/', 2);
        }
    };

    Stack<Integer> num = new Stack<>();
    Stack<Character> op = new Stack<>();

    public int calculate(String s) {
        // 去掉空格
        s = s.replace(" ", "");
        // (- 替换为 (0-
        // (+ 替换为 (0+
        s = s.replace("(-", "(0-");
        s = s.replace("(+", "(0+");
        // 第一个数为负数，往 num 加个 0
        if (s.charAt(0) == '-') {
            num.addLast(0);
        }
        // 遍历表达式
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch == '(') {
                op.push(ch);
            } else if (ch == ')') {
                while (op.peek() != '(') {
                    cal();
                }
                // 弹出 '('
                op.pop();
            } else {
                if (ch >= '0' && ch <= '9') {
                    int tmp = 0;
                    int j = i;
                    while (j < s.length() && s.charAt(j) >= '0' && s.charAt(j) <= '9') {
                        tmp = tmp * 10 + (s.charAt(j) - '0');
                        j++;
                    }
                    i = j - 1;
                    num.push(tmp);
                } else {
                    while (!op.empty() && op.peek() != '(' && map.get(op.peek()) >= map.get(ch)) {
                        cal();
                    }
                    op.push(ch);
                }
            }
        }
        while (!op.empty()) {
            cal();
        }
        return num.peek();
    }

    public void cal() {
        if (num.isEmpty() || num.size() < 2) {
            return;
        }
        if (op.isEmpty()) {
            return;
        }
        int b = num.pop();
        int a = num.pop();
        char ch = op.pop();
        int ans = 0;
        if (ch == '+') {
            ans = a + b;
        } else if (ch == '-') {
            ans = a - b;
        } else if (ch == '*') {
            ans = a * b;
        } else if (ch == '/') {
            ans = a / b;
        }
        num.push(ans);
    }
}
```






## 二叉树

### [144] 二叉树的前序遍历
```Java
/*
 * 给你二叉树的根节点 root ，返回它节点值的 前序 遍历。
 * 
 * 示例 1：
 * 输入：root = [1,null,2,3]
 * 输出：[1,2,3]
 * 
 * 示例 2：
 * 输入：root = [1,2,3,4,5,null,8,null,null,6,7,9]
 * 输出：[1,2,4,5,6,7,3,8,9]
 * 
 * 示例 3：
 * 输入：root = []
 * 输出：[]
 * 
 * 示例 4：
 * 输入：root = [1]
 * 输出：[1]
 * 
 * 提示：
 * 树中节点数目在范围 [0, 100] 内
 * -100 <= Node.val <= 100
 * 
 * 进阶：递归算法很简单，你可以通过迭代算法完成吗？
 */

// 迭代
class SolutionDD {
    public List<Integer> preorderTraversal(TreeNode root) {
        List<Integer> ans = new ArrayList<>();
        Stack<TreeNode> stk = new Stack<>();
        // 只要当前节点不为空，或者栈中还有节点，就继续遍历
        while (root != null || !stk.empty()) {
            // 将当前节点(并将其加入结果集)及所有的左子节点压入栈中
            while (root != null) {
                ans.add(root.val);
                stk.push(root);
                root = root.left;
            }
            // 此时 root 为 null，说明左子树走到底了，需要弹栈访问节点
            if (!stk.empty()) {
                // 查看栈顶节点（最左节点）
                root = stk.peek();
                // 弹出栈顶节点（已经处理完毕，不再需要）
                stk.pop();
                // 转向右子树
                // 如果右子树为空，下一次外层循环会继续弹栈回溯
                // 如果右子树不为空，下一次外层循环会进入内层 while 一路向左
                root = root.right;
            }
        }
        return ans;
    }
}

// 递归
class SolutionDG {
    List<Integer> ans = new ArrayList<>();

    public List<Integer> preorderTraversal(TreeNode root) {
        dfs(root);
        return ans;
    }

    public void dfs(TreeNode root) {
        if (root == null)
            return;
        // 根左右
        ans.add(root.val);
        dfs(root.left);
        dfs(root.right);
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

### [94] 二叉树的中序遍历
```Java
/*
 * 给定一个二叉树的根节点 root ，返回 它的 中序 遍历 。
 * 
 * 示例 1：
 * 输入：root = [1,null,2,3]
 * 输出：[1,3,2]
 * 
 * 示例 2：
 * 输入：root = []
 * 输出：[]
 * 
 * 示例 3：
 * 输入：root = [1]
 * 输出：[1]
 * 
 * 提示：
 * 树中节点数目在范围 [0, 100] 内
 * -100 <= Node.val <= 100
 * 
 * 进阶: 递归算法很简单，你可以通过迭代算法完成吗？
 */
import java.util.ArrayList;
import java.util.List;
import java.util.Stack;

// 迭代
class SolutionDD {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> ans = new ArrayList<>();
        Stack<TreeNode> stk = new Stack<>();
        // 只要当前节点不为空，或者栈中还有节点，就继续遍历
        while (root != null || !stk.empty()) {
            // 将当前节点及所有的左子节点压入栈中
            while (root != null) {
                stk.push(root);
                root = root.left;
            }
            // 此时 root 为 null，说明左子树走到底了，需要弹栈访问节点
            if(!stk.empty()){
                // 查看栈顶节点（最左节点），并将其加入结果集
                root = stk.peek();
                ans.add(root.val);
                // 弹出栈顶节点（已经处理完毕，不再需要）
                stk.pop();
                // 转向右子树
                // 如果右子树为空，下一次外层循环会继续弹栈回溯
                // 如果右子树不为空，下一次外层循环会进入内层 while 一路向左
                root = root.right;
            }
        }
        return ans;
    }
}

// 递归
class SolutionDG {
    private List<Integer> ans;

    public List<Integer> inorderTraversal(TreeNode root) {
        ans = new ArrayList<>();
        dfs(root);
        return ans;
    }

    public void dfs(TreeNode root) {
        if (root == null)
            return;
        // 左
        dfs(root.left);
        // 根
        ans.add(root.val);
        // 右
        dfs(root.right);
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [145] 二叉树的后序遍历
```Java
/*
 * 给你一棵二叉树的根节点 root ，返回其节点值的 后序遍历 。
 * 
 * 示例 1：
 * 输入：root = [1,null,2,3]
 * 输出：[3,2,1]
 * 
 * 示例 2：
 * 输入：root = [1,2,3,4,5,null,8,null,null,6,7,9]
 * 输出：[4,6,7,5,2,9,8,3,1]
 * 
 * 示例 3：
 * 输入：root = []
 * 输出：[]
 * 
 * 示例 4：
 * 输入：root = [1]
 * 输出：[1]
 * 
 * 提示：
 * 树中节点的数目在范围 [0, 100] 内
 * -100 <= Node.val <= 100
 * 
 * 进阶：递归算法很简单，你可以通过迭代算法完成吗？
 */
// 迭代
class SolutionDD {
    public List<Integer> postorderTraversal(TreeNode root) {
        List<Integer> ans = new ArrayList<>();
        Stack<TreeNode> stk = new Stack<>();
        // 记录上一个被完全访问过的节点
        TreeNode lastVisited = null; 
        
        while (root != null || !stk.isEmpty()) {
            // 一路向左，把左子节点全部压栈
            while (root != null) {
                stk.push(root);
                root = root.left;
            }
            
            // 此时 root 为 null，查看栈顶节点
            TreeNode peekNode = stk.peek();
            
            // 如果右子树存在，且右子树还没被访问过，就去处理右子树
            if (peekNode.right != null && peekNode.right != lastVisited) {
                root = peekNode.right;
            } else {
                // 否则（右子树为空，或者右子树已经处理过了），可以安全地弹出并访问当前节点
                ans.add(peekNode.val);
                // 标记为已访问，并弹栈
                lastVisited = stk.pop();
                // 注意这里 root 保持为 null，下一次循环会直接继续弹栈回溯
            }
        }
        return ans;
    }
}

// 递归
class SolutionDG {

    List<Integer> ans = new ArrayList<>();

    public List<Integer> postorderTraversal(TreeNode root) {
        dfs(root);
        return ans;
    }

    public void dfs(TreeNode root) {
        if (root == null)
            return;
        // 左右根
        dfs(root.left);
        dfs(root.right);
        ans.add(root.val);
    }

}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [105] 从前序与中序遍历序列构造二叉树
```Java
/*
 * 给定两个整数数组 preorder 和 inorder ，
 * 其中 preorder 是二叉树的先序遍历， inorder 是同一棵树的中序遍历，
 * 请构造二叉树并返回其根节点。
 * 
 * 示例 1:
 * 输入: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
 * 输出: [3,9,20,null,null,15,7]
 * 
 * 示例 2:
 * 输入: preorder = [-1], inorder = [-1]
 * 输出: [-1]
 * 
 * 提示:
 * 1 <= preorder.length <= 3000
 * inorder.length == preorder.length
 * -3000 <= preorder[i], inorder[i] <= 3000
 * preorder 和 inorder 均 无重复 元素
 * inorder 均出现在 preorder
 * preorder 保证 为二叉树的前序遍历序列
 * inorder 保证 为二叉树的中序遍历序列
 */
class Solution {

    // 用哈希表快速查找根节点在中序遍历中的位置
    HashMap<Integer, Integer> hashMap = new HashMap<>();

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        for (int i = 0; i < inorder.length; i++) {
            hashMap.put(inorder[i], i);
        }
        return build(preorder, 0, preorder.length - 1, inorder, 0, inorder.length - 1);
    }

    public TreeNode build(int[] preorder, int preL, int preR, int[] inorder, int inL, int inR) {
        // 递归结束
        if (preL > preR || inL > inR) {
            return null;
        }
        // 前序遍历的第一个点就是根节点
        TreeNode root = new TreeNode(preorder[preL]);
        // 找根节点在中序遍历的位置
        int pos = hashMap.get(root.val);
        // 递归左右子树
        root.left = build(preorder, preL + 1, preL + pos - inL, inorder, inL, pos - 1);
        root.right = build(preorder, preL + pos - inL + 1, preR, inorder, pos + 1, inR);
        return root;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [106] 从中序与后序遍历序列构造二叉树
```Java
/*
 * 给定两个整数数组 inorder 和 postorder ，
 * 其中 inorder 是二叉树的中序遍历， postorder 是同一棵树的后序遍历，
 * 请你构造并返回这颗 二叉树 。
 * 
 * 示例 1:
 * 输入：inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]
 * 输出：[3,9,20,null,null,15,7]
 * 
 * 示例 2:
 * 输入：inorder = [-1], postorder = [-1]
 * 输出：[-1]
 * 
 * 提示:
 * 1 <= inorder.length <= 3000
 * postorder.length == inorder.length
 * -3000 <= inorder[i], postorder[i] <= 3000
 * inorder 和 postorder 都由 不同 的值组成
 * postorder 中每一个值都在 inorder 中
 * inorder 保证是树的中序遍历
 * postorder 保证是树的后序遍历
 */
import java.util.*;

class Solution {

    // 用哈希表快速查找根节点在中序遍历中的位置
    HashMap<Integer, Integer> hashMap = new HashMap<>();

    public TreeNode buildTree(int[] inorder, int[] postorder) {
        for (int i = 0; i < inorder.length; i++) {
            hashMap.put(inorder[i], i);
        }
        return build(inorder, 0, inorder.length - 1, postorder, 0, postorder.length - 1);
    }

    public TreeNode build(int[] inorder, int inL, int inR, int[] postorder, int postL, int postR) {
        // 递归结束
        if (inL > inR || postL > postR) {
            return null;
        }
        // 后序遍历的最后一个点就是根节点
        TreeNode root = new TreeNode(postorder[postR]);
        // 找根节点在中序遍历的位置
        int pos = hashMap.get(root.val);
        // 递归左右子树
        root.left = build(inorder, inL, pos - 1, postorder, postL, postL + pos - inL - 1);
        root.right = build(inorder, pos + 1, inR, postorder, postL + pos - inL, postR - 1);
        return root;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [102] 二叉树的层序遍历
```Java
/*
 * 给你二叉树的根节点 root ，返回其节点值的 层序遍历 。 （即逐层地，从左到右访问所有节点）。
 * 
 * 示例 1：
 * 输入：root = [3,9,20,null,null,15,7]
 * 输出：[[3],[9,20],[15,7]]
 * 
 * 示例 2：
 * 输入：root = [1]
 * 输出：[[1]]
 * 
 * 示例 3：
 * 输入：root = []
 * 输出：[]
 * 
 * 提示：
 * 树中节点数目在范围 [0, 2000] 内
 * -1000 <= Node.val <= 1000
 */
import java.util.*;

class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        // 保存最终结果：每一层对应一个 List
        List<List<Integer>> ans = new ArrayList<>();
        // 队列：用于 BFS
        Queue<TreeNode> q = new LinkedList<>();
        // 根节点入队
        if (root != null) {
            q.add(root);
        }
        // 队列不为空：有节点没有遍历
        while (!q.isEmpty()) {
            // 保存当前这一层的所有节点值
            List<Integer> level = new ArrayList<>();
            int len = q.size();
            // 循环处理当前层的 len 个节点
            while (len-- > 0) {
                // 取出队首节点并且删除
                TreeNode t = q.remove();
                level.add(t.val);
                if (t.left != null) {
                    q.add(t.left);
                }
                if (t.right != null) {
                    q.add(t.right);
                }
            }
            // 把当前结果放进答案
            ans.add(level);
        }
        return ans;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

### [199] 二叉树的右视图
```Java
/*
 * 给定一个二叉树的 根节点 root，
 * 想象自己站在它的右侧，按照从顶部到底部的顺序，返回从右侧所能看到的节点值。
 * 
 * 示例 1：
 * 输入：root = [1,2,3,null,5,null,4]
 * 输出：[1,3,4]
 * 
 * 示例 2：
 * 输入：root = [1,2,3,4,null,null,null,5]
 * 输出：[1,3,4,5]
 * 
 * 示例 3：
 * 输入：root = [1,null,3]
 * 输出：[1,3]
 * 
 * 示例 4：
 * 输入：root = []
 * 输出：[]
 * 
 * 提示:
 * 二叉树的节点个数的范围是 [0,100]
 * -100 <= Node.val <= 100 
 */
import java.util.*;

class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> ans = new ArrayList<>();
        Queue<TreeNode> q = new LinkedList<>();
        if (root == null) {
            return ans;
        }
        q.add(root);
        while (!q.isEmpty()) {
            int len = q.size();
            for (int i = 0; i < len; i++) {
                TreeNode tmp = q.remove();
                if (tmp.left != null) {
                    q.add(tmp.left);
                }
                if (tmp.right != null) {
                    q.add(tmp.right);
                }
                if (i == len - 1) {
                    ans.add(tmp.val);
                }
            }
        }
        return ans;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

### [662] 二叉树最大宽度
```Java
/*
 * 给你一棵二叉树的根节点 root ，返回树的 最大宽度 。
 * 树的 最大宽度 是所有层中最大的 宽度 。
 * 每一层的 宽度 被定义为该层最左和最右的非空节点（即，两个端点）之间的长度。
 * 将这个二叉树视作与满二叉树结构相同，两端点间会出现一些延伸到这一层的 null 节点，
 * 这些 null 节点也计入长度。
 * 题目数据保证答案将会在  32 位 带符号整数范围内。
 * 
 * 示例 1：
 * 输入：root = [1,3,2,5,3,null,9]
 * 输出：4
 * 解释：最大宽度出现在树的第 3 层，宽度为 4 (5,3,null,9) 。
 * 
 * 示例 2：
 * 输入：root = [1,3,2,5,null,null,9,6,null,7]
 * 输出：7
 * 解释：最大宽度出现在树的第 4 层，宽度为 7 (6,null,null,null,null,null,7) 。
 * 
 * 示例 3：
 * 输入：root = [1,3,2,5]
 * 输出：2
 * 解释：最大宽度出现在树的第 2 层，宽度为 2 (3,2) 。
 * 
 * 提示：
 * 树中节点的数目范围是 [1, 3000]
 * -100 <= Node.val <= 100
 */
class Solution {
/*
 * 对整个树进行层级遍历。遍历时，记录每一层所有结点的编号。
 * 根结点编号为 1
 * 某个结点的左儿子结点编号为 2*i
 * 某个结点的右儿子结点编号为 2*i+1
 * 在每一层开始时，把所有节点的编号都减去该层最左节点的编号，让每一层的最左节点编号从 0 开始
 */

    // 自定义一个内部类，用来存节点和它的编号
    class NodeInfo {
        TreeNode node;
        int index;

        NodeInfo(TreeNode node, int index) {
            this.node = node;
            this.index = index;
        }
    }

    public int widthOfBinaryTree(TreeNode root) {
        int ans = 0;
        Queue<NodeInfo> q = new LinkedList<>();
        q.add(new NodeInfo(root, 1));

        while (!q.isEmpty()) {
            int len = q.size();
            // 当前层最左侧节点的编号
            int leftIndex = q.peek().index;
            int rightIndex = leftIndex;
            for (int i = 0; i < len; i++) {
                NodeInfo cur = q.remove();
                // 将编号减去当前层最左侧编号，使其从0开始
                int curIndex = cur.index - leftIndex;
                // 更新最右侧编号
                rightIndex = curIndex;
                if (cur.node.left != null) {
                    q.add(new NodeInfo(cur.node.left, curIndex * 2));
                }
                if (cur.node.right != null) {
                    q.add(new NodeInfo(cur.node.right, curIndex * 2 + 1));
                }
            }
            // 更新当前层的宽度
            ans = Math.max(ans, rightIndex + 1);
        }
        return ans;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [101] 对称二叉树
```Java
/*
 * 给你一个二叉树的根节点 root ， 检查它是否轴对称。
 * 
 * 示例 1：
 * 输入：root = [1,2,2,3,4,4,3]
 * 输出：true
 * 
 * 示例 2：
 * 输入：root = [1,2,2,null,3,null,3]
 * 输出：false
 * 
 * 提示：
 * 树中节点数目在范围 [1, 1000] 内
 * -100 <= Node.val <= 100
 * 
 * 进阶：你可以运用递归和迭代两种方法解决这个问题吗？
 */
import java.util.Stack;
// 迭代
class SolutionDD {
    public boolean isSymmetric(TreeNode root) {
        if (root == null)
            return true;
        // 栈中成对存放需要比较的节点
        Stack<TreeNode> stk = new Stack<>();
        // 入栈：先左后右
        stk.push(root.left);
        stk.push(root.right);
        while (!stk.empty()) {
            // 出栈：先右后左
            TreeNode R = stk.pop();
            TreeNode L = stk.pop();
            // 两个都为空，说明对称，继续下一对
            if (L == null && R == null)
                continue;
            // 其中一个为空，或者值不相等，说明不对称
            if (L == null || R == null || L.val != R.val)
                return false;
            // 按对称顺序压入栈：左左 vs 右右，左右 vs 右左
            stk.push(L.left);
            stk.push(R.right);
            stk.push(L.right);
            stk.push(R.left);
        }
        return true;
    }
}

// 递归
class SolutionDG {
    public boolean isSymmetric(TreeNode root) {
        if (root == null)
            return true;
        return dfs(root.left, root.right);
    }

    public boolean dfs(TreeNode L, TreeNode R) {
        if (L == null && R == null)
            return true;
        if (L != null && R != null) {
            if (L.val != R.val)
                return false;
            return dfs(L.left, R.right) && dfs(L.right, R.left);
        }
        return false;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [226] 翻转二叉树
```Java
/*
 * 给你一棵二叉树的根节点 root ，翻转这棵二叉树，并返回其根节点。
 * 
 * 示例 1：
 * 输入：root = [4,2,7,1,3,6,9]
 * 输出：[4,7,2,9,6,3,1]
 * 
 * 示例 2：
 * 输入：root = [2,1,3]
 * 输出：[2,3,1]
 * 
 * 示例 3：
 * 输入：root = []
 * 输出：[]
 * 
 * 提示：
 * 树中节点数目范围在 [0, 100] 内
 * -100 <= Node.val <= 100
 */
class Solution {
    public TreeNode invertTree(TreeNode root) {
        // 边界条件：空节点直接返回
        if (root == null)
            return null;
        // 交换当前节点的左右子树
        TreeNode tmp = root.left;
        root.left = root.right;
        root.right = tmp;
        // 递归翻转左右子树
        invertTree(root.left);
        invertTree(root.right);
        return root;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```




### [110] 平衡二叉树
```Java
/*
 * 给定一个二叉树，判断它是否是 平衡二叉树  
 * 
 * 示例 1：
 * 输入：root = [3,9,20,null,null,15,7]
 * 输出：true
 * 
 * 示例 2：
 * 输入：root = [1,2,2,3,3,null,null,4,4]
 * 输出：false
 * 
 * 示例 3：
 * 输入：root = []
 * 输出：true
 * 
 * 提示：
 * 树中的节点数在范围 [0, 5000] 内
 * -10^4 <= Node.val <= 10^4
 */
class Solution {
    public boolean isBalanced(TreeNode root) {
        if (root == null)
            return true;
        int l = maxDepth(root.left);
        int r = maxDepth(root.right);
        boolean flag = Math.abs(r - l) < 2;
        return flag && isBalanced(root.left) && isBalanced(root.right);
    }

    public int maxDepth(TreeNode root) {
        if (root == null)
            return 0;
        int l = maxDepth(root.left);
        int r = maxDepth(root.right);
        return Math.max(l, r) + 1;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [98] 验证二叉搜索树
```Java
/*
 * 给你一个二叉树的根节点 root ，判断其是否是一个有效的二叉搜索树。
 * 有效 二叉搜索树定义如下：
 * 节点的左子树只包含 严格小于 当前节点的数。
 * 节点的右子树只包含 严格大于 当前节点的数。
 * 所有左子树和右子树自身必须也是二叉搜索树。
 * 
 * 示例 1：
 * 输入：root = [2,1,3]
 * 输出：true
 * 
 * 示例 2：
 * 输入：root = [5,1,4,null,null,3,6]
 * 输出：false
 * 解释：根节点的值是 5 ，但是右子节点的值是 4 。
 * 
 * 提示：
 * 树中节点数目范围在[1, 10^4] 内
 * -2^31 <= Node.val <= 2^31 - 1
 */
class Solution {
    public boolean isValidBST(TreeNode root) {
        return dfs(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    public boolean dfs(TreeNode root, long minValue, long maxValue) {
        if (root == null) {
            return true;
        }
        int tmp = root.val;
        if (tmp <= minValue || tmp >= maxValue) {
            return false;
        }
        return dfs(root.left, minValue, tmp) && dfs(root.right, tmp, maxValue);
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

### [958] 二叉树的完全性检验
```Java
/*
 * 给你一棵二叉树的根节点 root ，请你判断这棵树是否是一棵 完全二叉树 。
 * 在一棵 完全二叉树 中，除了最后一层外，所有层都被完全填满，并且最后一层中的所有节点都尽可能靠左。
 * 最后一层（第 h 层）中可以包含 1 到 2^h 个节点。
 * 
 * 示例 1：
 * 输入：root = [1,2,3,4,5,6]
 * 输出：true
 * 
 * 示例 2：
 * 输入：root = [1,2,3,4,5,null,7]
 * 输出：false
 * 
 * 提示：
 * 树中节点数目在范围 [1, 100] 内
 * 1 <= Node.val <= 1000
 */
class Solution {
    // 层序遍历：遍历到了一个空节点后，再遍历必须全是空节点
    public boolean isCompleteTree(TreeNode root) {
        Queue<TreeNode> q = new LinkedList<>();
        q.add(root);
        // 标记是否遇到了空节点
        boolean hasNull = false;
        while (!q.isEmpty()) {
            TreeNode cur = q.remove();
            // 判断是否为空节点
            if (cur == null) {
                hasNull = true;
            } else {
                // 已经遇见空节点并且当前节点非空
                if (hasNull == true) {
                    return false;
                }
                q.add(cur.left);
                q.add(cur.right);
            }
        }
        return true;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```



### [235] 二叉搜索树的最近公共祖先
```Java
/*
 * 给定一个二叉搜索树, 找到该树中两个指定节点的最近公共祖先。
 * 
 * 例如，给定如下二叉搜索树:  root = [6,2,8,0,4,7,9,null,null,3,5]
 * 
 * 示例 1:
 * 输入: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
 * 输出: 6 
 * 解释: 节点 2 和节点 8 的最近公共祖先是 6。
 * 
 * 示例 2:
 * 输入: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
 * 输出: 2
 * 解释: 节点 2 和节点 4 的最近公共祖先是 2, 因为根据定义最近公共祖先节点可以为节点本身。
 * 
 * 说明:
 * 所有节点的值都是唯一的。
 * p、q 为不同节点且均存在于给定的二叉搜索树中。
 */
class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        // 一个在左，一个在右 ---> 当前节点就是
        // 一个在左，一个在左 ---> 递归左节点
        // 一个在右，一个在右 ---> 递归右节点
        if ((p.val < root.val && q.val > root.val) || (p.val > root.val && q.val < root.val)) {
            return root;
        }
        if (p.val < root.val && q.val < root.val) {
            return lowestCommonAncestor(root.left, p, q);
        }
        if (p.val > root.val && q.val > root.val) {
            return lowestCommonAncestor(root.right, p, q);
        }
        return root;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}
```




### [236] 二叉树的最近公共祖先
![](20261126001.png)
```Java
/*
 * 给定一个二叉树, 找到该树中两个指定节点的最近公共祖先。
 * 
 * 示例 1：
 * 输入：root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
 * 输出：3
 * 解释：节点 5 和节点 1 的最近公共祖先是节点 3 。
 * 
 * 示例 2：
 * 输入：root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
 * 输出：5
 * 解释：节点 5 和节点 4 的最近公共祖先是节点 5 。因为根据定义最近公共祖先节点可以为节点本身。
 * 
 * 示例 3：
 * 输入：root = [1,2], p = 1, q = 2
 * 输出：1
 * 
 * 提示：
 * 树中节点数目在范围 [2, 10^5] 内。
 * -10^9 
 * 所有 Node.val 互不相同 。
 * p != q
 * p 和 q 均存在于给定的二叉树中。
 */
class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null) {
            return null;
        }
        if (root == p || root == q) {
            return root;
        }
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) {
            return root;
        }
        if (left != null && right == null) {
            return left;
        }
        if (left == null && right != null) {
            return right;
        }
        return null;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode(int x) {
        val = x;
    }
}
```



### [104] 二叉树的最大深度
```Java
/*
 * 给定一个二叉树 root ，返回其最大深度。
 * 二叉树的 最大深度 是指从根节点到最远叶子节点的最长路径上的节点数。
 * 
 * 示例 1：
 * 输入：root = [3,9,20,null,null,15,7]
 * 输出：3
 * 
 * 示例 2：
 * 输入：root = [1,null,2]
 * 输出：2
 * 
 * 提示：
 * 树中节点的数量在 [0, 10^4] 区间内。
 * -100 <= Node.val <= 100
 */
class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null)
            return 0;
        int l = maxDepth(root.left);
        int r = maxDepth(root.right);
        return Math.max(l, r) + 1;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

### [129] 求根节点到叶节点数字之和
```Java
/*
 * 给你一个二叉树的根节点 root ，树中每个节点都存放有一个 0 到 9 之间的数字。
 * 每条从根节点到叶节点的路径都代表一个数字：
 * 例如，从根节点到叶节点的路径 1 -> 2 -> 3 表示数字 123 。
 * 计算从根节点到叶节点生成的 所有数字之和 。
 * 叶节点 是指没有子节点的节点。
 * 
 * 示例 1：
 * 输入：root = [1,2,3]
 * 输出：25
 * 解释：
 * 从根到叶子节点路径 1->2 代表数字 12
 * 从根到叶子节点路径 1->3 代表数字 13
 * 因此，数字总和 = 12 + 13 = 25
 * 
 * 示例 2：
 * 输入：root = [4,9,0,5,1]
 * 输出：1026
 * 解释：
 * 从根到叶子节点路径 4->9->5 代表数字 495
 * 从根到叶子节点路径 4->9->1 代表数字 491
 * 从根到叶子节点路径 4->0 代表数字 40
 * 因此，数字总和 = 495 + 491 + 40 = 1026
 * 
 * 提示：
 * 树中节点的数目在范围 [1, 1000] 内
 * 树的深度不超过 10
 */
class Solution {
    int ans = 0;

    public int sumNumbers(TreeNode root) {
        dfs(root, root.val);
        return ans;
    }

    public void dfs(TreeNode root, int num) {
        if (root.left == null && root.right == null) {
            ans += num;
        }
        if (root.left != null) {
            int value = root.left.val;
            dfs(root.left, num * 10 + value);
        }
        if (root.right != null) {
            int value = root.right.val;
            dfs(root.right, num * 10 + value);
        }
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [112] 路径总和
```Java
/*
 * 给你二叉树的根节点 root 和一个表示目标和的整数 targetSum 。
 * 判断该树中是否存在 根节点到叶子节点的路径，这条路径上所有节点值相加等于目标和 targetSum 。
 * 如果存在，返回 true ；否则，返回 false 。
 * 叶子节点 是指没有子节点的节点。
 * 
 * 示例 1：
 * 输入：root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22
 * 输出：true
 * 解释：等于目标和的根节点到叶节点路径如上图所示。
 * 
 * 示例 2：
 * 输入：root = [1,2,3], targetSum = 5
 * 输出：false
 * 解释：树中存在两条根节点到叶子节点的路径：
 * (1 --> 2): 和为 3
 * (1 --> 3): 和为 4
 * 不存在 sum = 5 的根节点到叶子节点的路径。
 * 
 * 示例 3：
 * 输入：root = [], targetSum = 0
 * 输出：false
 * 解释：由于树是空的，所以不存在根节点到叶子节点的路径。
 * 
 * 提示：
 * 树中节点的数目在范围 [0, 5000] 内
 * -1000 <= Node.val <= 1000
 * -1000 <= targetSum <= 1000
 */
class Solution {
    public boolean hasPathSum(TreeNode root, int targetSum) {
        if (root == null)
            return false;
        targetSum -= root.val;
        if (root.left == null && root.right == null)
            return targetSum == 0;
        boolean flagL = root.left != null && hasPathSum(root.left, targetSum);
        boolean flagR = root.right != null && hasPathSum(root.right, targetSum);
        return flagL || flagR;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [113] 路径总和 II
```Java
/*
 * 给你二叉树的根节点 root 和一个整数目标和 targetSum ，
 * 找出所有 从根节点到叶子节点 路径总和等于给定目标和的路径。
 * 叶子节点 是指没有子节点的节点。
 * 
 * 示例 1：
 * 输入：root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22
 * 输出：[[5,4,11,2],[5,8,4,5]]
 * 
 * 示例 2：
 * 输入：root = [1,2,3], targetSum = 5
 * 输出：[]
 * 
 * 示例 3：
 * 输入：root = [1,2], targetSum = 0
 * 输出：[]
 * 

 * 提示：
 * 树中节点总数在范围 [0, 5000] 内
 */
import java.util.ArrayList;
import java.util.List;

class Solution {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> path = new ArrayList<>();

    public List<List<Integer>> pathSum(TreeNode root, int targetSum) {
        dfs(root, targetSum);
        return ans;
    }

    public void dfs(TreeNode root, int targetSum) {
        if (root == null)
            return;
        targetSum -= root.val;
        path.add(root.val);
        if (root.left == null && root.right == null) {
            if (targetSum == 0) {
                // 必须 new 一个新列表，否则存的是引用
                ans.add(new ArrayList<>(path));
            }
        }
        dfs(root.left, targetSum);
        dfs(root.right, targetSum);
        // 回溯：移除当前节点（关键修正：移除最后一个元素）
        path.remove(path.size() - 1);
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```

### [124] 二叉树中的最大路径和
```Java
/*
 * 二叉树中的 路径 被定义为一条节点序列，序列中每对相邻节点之间都存在一条边。
 * 同一个节点在一条路径序列中至多出现一次 。
 * 该路径至少包含一个节点，且不一定经过根节点。
 * 路径和是路径中各节点值的总和。
 * 给你一个二叉树的根节点 root ，返回其最大路径和 。
 * 
 * 示例 1：
 * 输入：root = [1,2,3]
 * 输出：6
 * 解释：最优路径是 2 -> 1 -> 3 ，路径和为 2 + 1 + 3 = 6
 * 
 * 示例 2：
 * 输入：root = [-10,9,20,null,null,15,7]
 * 输出：42
 * 解释：最优路径是 15 -> 20 -> 7 ，路径和为 15 + 20 + 7 = 42
 * 
 * 提示：
 * 树中节点数目范围是 [1, 3 * 10^4]
 * -1000 <= Node.val <= 1000
 */
class Solution {
    int ans = Integer.MIN_VALUE;

    public int maxPathSum(TreeNode root) {
        dfs(root);
        return ans;
    }

    // 以 u 为起点，只往左或者只往右延伸的最大单链和
    public int dfs(TreeNode u) {
        if (u == null) {
            return 0;
        }
        int L = dfs(u.left);
        int R = dfs(u.right);

        // 以 u 为连接点，更新全局答案
        int tmp = u.val + (L > 0 ? L : 0) + (R > 0 ? R : 0);
        ans = Math.max(ans, tmp);

        // 返回给父节点（两边都不走 只往左 只往右）
        return u.val + Math.max(0, L > R ? L : R);
    }
}
class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```


### [543] 二叉树的直径
```Java
/*
 * 给你一棵二叉树的根节点，返回该树的 直径 。
 * 二叉树的 直径 是指树中任意两个节点之间最长路径的 长度 。
 * 这条路径可能经过也可能不经过根节点 root 。
 * 两节点之间路径的 长度 由它们之间边数表示。
 * 
 * 示例 1：
 * 输入：root = [1,2,3,4,5]
 * 输出：3
 * 解释：3 ，取路径 [4,2,1,3] 或 [5,2,1,3] 的长度。
 * 
 * 示例 2：
 * 输入：root = [1,2]
 * 输出：1
 * 
 * 提示：
 * 树中节点数目在范围 [1, 10^4] 内
 * -100 <= Node.val <= 100
 */
class Solution {
    int ans = 0;// 记录遍历过程中遇到的最大直径

    public int diameterOfBinaryTree(TreeNode root) {
        dfs(root);
        return ans;
    }

    // 计算以 root 为根的子树的最大深度（节点数）
    // 同时更新经过 root 的路径的最大直径
    public int dfs(TreeNode root) {
        if (root == null)
            return 0;
        // 递归计算左右子树的深度（节点数）
        int L = dfs(root.left);
        int R = dfs(root.right);
        // 经过当前节点的最长路径的边数 = 左子树深度 + 右子树深度
        ans = Math.max(ans, L + R);
        // 返回当前子树的最大深度（节点数）
        return Math.max(L, R) + 1;
    }
}

class TreeNode {
    int val;
    TreeNode left;
    TreeNode right;

    TreeNode() {
    }

    TreeNode(int val) {
        this.val = val;
    }

    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
```



## 动态规划


### [300] 最长递增子序列
```Java
/*
 * 给你一个整数数组 nums ，找到其中最长严格递增子序列的长度。
 * 子序列 是由数组派生而来的序列，删除（或不删除）数组中的元素而不改变其余元素的顺序。
 * 例如，[3,6,2,7] 是数组 [0,3,1,6,2,2,7]的子序列。
 * 
 * 示例 1：
 * 输入：nums = [10,9,2,5,3,7,101,18]
 * 输出：4
 * 解释：最长递增子序列是 [2,3,7,101]，因此长度为 4 。
 * 
 * 示例 2：
 * 输入：nums = [0,1,0,3,2,3]
 * 输出：4
 * 
 * 示例 3：
 * 输入：nums = [7,7,7,7,7,7,7]
 * 输出：1
 * 
 * 提示：
 * 1 <= nums.length <= 2500
 * -10^4 <= nums[i] <= 10^4
 * 
 * 进阶：你能将算法的时间复杂度降低到 O(n log(n)) 吗?
 */
class Solution {
    // 时间复杂度：O(nlogn)
    public int lengthOfLIS(int[] nums) {
        int n = nums.length;
        // flag 数组存储长度为 i 的递增子序列的最小结尾数字
        // 最长递增子序列的长度最大是 n
        int[] flag = new int[n];
        int size = 0;
        for (int num : nums) {
            // 如果 flag 为空，或者 num 比 flag 的最后一个元素大，直接追加
            if (size == 0 || num > flag[size - 1]) {
                flag[size++] = num;
            }
            // 否则，需要替换
            else {
                // 如果 num 小于等于第一个元素，直接替换第一个
                if (num <= flag[0]) {
                    flag[0] = num;
                }
                // 找最后一个 小于num 的位置
                else {
                    int L = 0, R = size - 1;
                    while (L < R) {
                        int mid = L + R + 1 >> 1;
                        if (flag[mid] < num) {
                            L = mid;
                        } else {
                            R = mid - 1;
                        }
                    }
                    // 此时 R+1 就是第一个 大于等于num 的位置
                    flag[R + 1] = num;
                }
            }
        }
        return size;
    }
}

class SolutionTLE {
    // 时间复杂度：O(n^2)
    public int lengthOfLIS(int[] nums) {
        int n = nums.length;
        // dp[i]：以nums[i]为终点的严格递增子序列的长度的集合
        // 性质：max
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        int ans = 1;
        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    dp[i] = Math.max(dp[i], dp[j] + 1);
                    ans = Math.max(ans, dp[i]);
                }
            }
        }
        return ans;
    }
}
```

### [1143] 最长公共子序列

![](20261217001.png)

```Java
/*
 * 给定两个字符串 text1 和 text2，返回这两个字符串的最长 公共子序列 的长度。如果不存在 公共子序列 ，返回 0 。
 * 一个字符串的子序列是指这样一个新的字符串：
 * 它是由原字符串在不改变字符的相对顺序的情况下删除某些字符（也可以不删除任何字符）后组成的新字符串。
 * 例如，"ace" 是 "abcde" 的子序列，但 "aec" 不是 "abcde" 的子序列。
 * 两个字符串的 公共子序列 是这两个字符串所共同拥有的子序列。
 * 
 * 示例 1：
 * 输入：text1 = "abcde", text2 = "ace" 
 * 输出：3  
 * 解释：最长公共子序列是 "ace" ，它的长度为 3 。
 * 
 * 示例 2：
 * 输入：text1 = "abc", text2 = "abc"
 * 输出：3
 * 解释：最长公共子序列是 "abc" ，它的长度为 3 。
 * 
 * 示例 3：
 * 输入：text1 = "abc", text2 = "def"
 * 输出：0
 * 解释：两个字符串没有公共子序列，返回 0 。
 * 
 * 提示：
 * text1 和 text2 仅由小写英文字符组成。
 */
class Solution {
    public int longestCommonSubsequence(String s1, String s2) {
        int n1 = s1.length(), n2 = s2.length();
        // dp[i][j]：s1的前i个 和 s2的前j个的最长公共子序列的长度
        // 性质：max
        int[][] dp = new int[n1 + 1][n2 + 1];
        for (int i = 1; i <= n1; i++) {
            for (int j = 1; j <= n2; j++) {
                if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                    dp[i][j] = Math.max(dp[i - 1][j - 1] + 1, Math.max(dp[i - 1][j], dp[i][j - 1]));
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[n1][n2];
    }
}
```







### [53] 最大子数组和
```Java
/*
 * 给你一个整数数组 nums ，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。
 * 子数组 是数组中的一个连续部分。
 * 
 * 示例 1：
 * 输入：nums = [-2,1,-3,4,-1,2,1,-5,4]
 * 输出：6
 * 解释：连续子数组 [4,-1,2,1] 的和最大，为 6 。
 * 
 * 示例 2：
 * 输入：nums = [1]
 * 输出：1
 * 
 * 示例 3：
 * 输入：nums = [5,4,-1,7,8]
 * 输出：23
 * 
 * 提示：
 * 1 <= nums.length <= 10^5
 * -10^4 <= nums[i] <= 10^4
 * 
 * 进阶：如果你已经实现复杂度为 O(n) 的解法，尝试使用更为精妙的 分治法 求解。
 * 
 */
class Solution {
    // dp[i]：所有以 nums[i] 结尾的子串中的最大和是多少
    // dp[i] = max(nums[i],dp[i-1]+nums[i])
    /*
     * public int maxSubArray(int[] nums) {
     * int[] dp = new int[nums.length];
     * dp[0] = nums[0];
     * int ans = dp[0];
     * for (int i = 1; i < nums.length; i++) {
     * dp[i] = Math.max(nums[i], dp[i - 1] + nums[i]);
     * ans = Math.max(ans, dp[i]);
     * }
     * return ans;
     * }
     */

    // 再优化：不需要数组
    public int maxSubArray(int[] nums) {
        int tmp = nums[0];
        int ans = tmp;
        for (int i = 1; i < nums.length; i++) {
            int cur = Math.max(nums[i], tmp + nums[i]);
            ans = Math.max(ans, cur);
            tmp = cur;
        }
        return ans;
    }
}
```

### [152] 乘积最大子数组
```Java
/*
 * 给你一个整数数组 nums ，请你找出数组中乘积最大的非空连续 子数组（该子数组中至少包含一个数字），并返回该子数组所对应的乘积。
 * 测试用例的答案是一个 32-位 整数。
 * 请注意，一个只包含一个元素的数组的乘积是这个元素的值。
 * 
 * 示例 1:
 * 输入: nums = [2,3,-2,4]
 * 输出: 6
 * 解释: 子数组 [2,3] 有最大乘积 6。
 * 
 * 示例 2:
 * 输入: nums = [-2,0,-1]
 * 输出: 0
 * 解释: 结果不能为 2, 因为 [-2,-1] 不是子数组。
 * 
 * 提示:
 * 1 <= nums.length <= 2 * 10^4
 * -10 <= nums[i] <= 10
 * nums 的任何子数组的乘积都 保证 是一个 32-位 整数
 */
class Solution {
    public int maxProduct(int[] nums) {
        int n = nums.length;
        int ans = Integer.MIN_VALUE;
        // f[i]：以i为右端点的所有区间的乘积最大值
        // g[i]：以i为右端点的所有区间的乘积最小值
        // int[] f = new int[n];
        // int[] g = new int[n];
        // 由于 f[i] 只和 f[i-1] 有关，可以不开数组
        // 由于 g[i] 只和 g[i-1] 有关，可以不开数组
        int f = nums[0];
        int g = nums[0];
        ans = Math.max(f, g);
        for (int i = 1; i < n; i++) {
            int tmp1 = nums[i];
            int tmp2 = nums[i] * f;
            int tmp3 = nums[i] * g;
            f = Math.max(tmp1, Math.max(tmp2, tmp3));
            g = Math.min(tmp1, Math.min(tmp2, tmp3));
            ans = Math.max(ans, f > g ? f : g);
        }
        return ans;
    }
}
```


### [718] 最长重复子数组
```Java
/*
 * 给两个整数数组 nums1 和 nums2 ，返回 两个数组中 公共的 、长度最长的子数组的长度 。
 * 
 * 示例 1：
 * 输入：nums1 = [1,2,3,2,1], nums2 = [3,2,1,4,7]
 * 输出：3
 * 解释：长度最长的公共子数组是 [3,2,1] 。
 * 
 * 示例 2：
 * 输入：nums1 = [0,0,0,0,0], nums2 = [0,0,0,0,0]
 * 输出：5
 * 
 * 提示：
 * 1 <= nums1.length, nums2.length <= 1000
 * 0 <= nums1[i], nums2[i] <= 100
 */

// O(n^2)
class Solution {
    public int findLength(int[] nums1, int[] nums2) {
        int n1 = nums1.length, n2 = nums2.length;
        // dp[i][j]：以A的第i个结尾 和 B的第j个结尾的公共子数组的长度
        // 性质：max
        int[][] dp = new int[n1 + 1][n2 + 1];
        int ans = 0;
        for (int i = 1; i <= n1; i++) {
            for (int j = 1; j <= n2; j++) {
                if (nums1[i - 1] == nums2[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = 0;
                }
                ans = Math.max(ans, dp[i][j]);
            }
        }
        return ans;
    }
}

// O(nlogn)
class Solution {
    // 分别存储数组 A 和 B 的前缀哈希值
    long[] ha;
    long[] hb;
    // 存储进制基数 P 的 i 次方，用于哈希值拼接与相减
    long[] p;
    int P = 131;

    // 计算数组 h（前缀哈希）中区间 [l, r] 的哈希值
    public long get(int r, int l, long[] h) {
        return h[r] - h[l - 1] * p[r - l + 1];
    }

    // 检查是否存在长度为 mid 的公共连续子数组
    public boolean check(int mid) {
        Set<Long> set = new HashSet<>();
        // 枚举数组 A 中所有长度为 mid 的子数组，将其哈希值存入 Set
        for (int i = mid; i < ha.length; i++) {
            set.add(get(i, i - mid + 1, ha));
        }
        // 枚举数组 B 中所有长度为 mid 的子数组
        for (int i = mid; i < hb.length; i++) {
            // 如果其哈希值在 Set 中出现过，说明存在长度为 mid 的公共子数组
            if (set.contains(get(i, i - mid + 1, hb))) {
                return true;
            }
        }
        return false;
    }

    public int findLength(int[] A, int[] B) {
        int n = A.length;
        int m = B.length;
        ha = new long[n + 1];
        hb = new long[m + 1];
        for (int i = 1; i <= n; i++) {
            ha[i] = ha[i - 1] * P + A[i - 1];
        }
        for (int i = 1; i <= m; i++) {
            hb[i] = hb[i - 1] * P + B[i - 1];
        }
        p = new long[n + 1];
        p[0] = 1;
        for (int i = 1; i <= n; i++) {
            p[i] = p[i - 1] * P;
        }
        // 二分查找最大公共子数组长度
        // 单调性：如果存在长度为 mid 的公共子数组，那么一定存在长度小于 mid 的公共子数组
        int L = 0, R = n;
        while (L < R) {
            int mid = (L + R + 1) / 2;
            if (check(mid)) {
                L = mid;
            } else {
                R = mid - 1;
            }
        }
        return L;
    }
}
```






### [62] 不同路径
```Java
/*
 * 一个机器人位于一个 m x n 网格的左上角 （起始点在下图中标记为 “Start” ）。
 * 机器人每次只能向下或者向右移动一步。机器人试图达到网格的右下角（在下图中标记为 “Finish” ）。
 * 问总共有多少条不同的路径？
 * 
 * 示例 1：
 * 输入：m = 3, n = 7
 * 输出：28
 * 
 * 示例 2：
 * 输入：m = 3, n = 2
 * 输出：3
 * 解释：
 * 从左上角开始，总共有 3 条路径可以到达右下角。
 * 1. 向右 -> 向下 -> 向下
 * 2. 向下 -> 向下 -> 向右
 * 3. 向下 -> 向右 -> 向下
 * 
 * 示例 3：
 * 输入：m = 7, n = 3
 * 输出：28
 * 
 * 示例 4：
 * 输入：m = 3, n = 3
 * 输出：6
 * 
 * 提示：
 * 1 <= m, n <= 100
 * 题目数据保证答案小于等于 2 * 10^9
 */
class Solution {
    public int uniquePaths(int m, int n) {
        int[][] dp = new int[m][n];
        for (int i = 0; i < m; i++) {
            dp[i][0] = 1;
        }
        for (int j = 0; j < n; j++) {
            dp[0][j] = 1;
        }
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
            }
        }
        return dp[m - 1][n - 1];
    }
}
```


### [63] 不同路径 II
```Java
/*
 * 给定一个 m x n 的整数数组 grid。一个机器人初始位于 左上角（即 grid[0][0]）。
 * 机器人尝试移动到 右下角（即 grid[m - 1][n - 1]）。机器人每次只能向下或者向右移动一步。
 * 网格中的障碍物和空位置分别用 1 和 0 来表示。机器人的移动路径中不能包含 任何 有障碍物的方格。
 * 返回机器人能够到达右下角的不同路径数量。
 * 测试用例保证答案小于等于 2 * 10^9。
 * 
 * 示例 1：
 * 输入：obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]
 * 输出：2
 * 解释：3x3 网格的正中间有一个障碍物。
 * 从左上角到右下角一共有 2 条不同的路径：
 * 1. 向右 -> 向右 -> 向下 -> 向下
 * 2. 向下 -> 向下 -> 向右 -> 向右
 * 
 * 示例 2：
 * 输入：obstacleGrid = [[0,1],[0,0]]
 * 输出：1
 * 
 * 提示：
 * m == obstacleGrid.length
 * n == obstacleGrid[i].length
 * 1 <= m, n <= 100
 * obstacleGrid[i][j] 为 0 或 1
 */
class Solution {
    public int uniquePathsWithObstacles(int[][] obstacleGrid) {
        int m = obstacleGrid.length;
        int n = obstacleGrid[0].length;
        int[][] dp = new int[m][n];
        for (int i = 0; i < m; i++) {
            if (obstacleGrid[i][0] == 1) {
                break;
            }
            dp[i][0] = 1;
        }
        for (int j = 0; j < n; j++) {
            if (obstacleGrid[0][j] == 1) {
                break;
            }
            dp[0][j] = 1;
        }
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                if (obstacleGrid[i][j] == 0) {
                    dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
                }
            }
        }
        return dp[m - 1][n - 1];
    }
}
```

### [64] 最小路径和
```Java
/*
 * 给定一个包含非负整数的 m x n 网格 grid ，请找出一条从左上角到右下角的路径，使得路径上的数字总和为最小。
 * 说明：每次只能向下或者向右移动一步。
 * 
 * 示例 1：
 * 输入：grid = [[1,3,1],[1,5,1],[4,2,1]]
 * 输出：7
 * 解释：因为路径 1→3→1→1→1 的总和最小。
 * 
 * 示例 2：
 * 输入：grid = [[1,2,3],[4,5,6]]
 * 输出：12
 * 
 * 提示：
 * m == grid.length
 * n == grid[i].length
 * 1 <= m, n <= 200
 * 0 <= grid[i][j] <= 200
 */
class Solution {
    public int minPathSum(int[][] grid) {
        int m = grid.length;
        int n = grid[0].length;
        int[][] dp = new int[m][n];
        dp[0][0] = grid[0][0];
        for (int i = 1; i < m; i++) {
            dp[i][0] = grid[i][0] + dp[i - 1][0];
        }
        for (int j = 1; j < n; j++) {
            dp[0][j] = grid[0][j] + dp[0][j - 1];
        }
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + grid[i][j];
            }
        }
        return dp[m - 1][n - 1];
    }
}
```



### [221] 最大正方形
```Java
/*
 * 在一个由 '0' 和 '1' 组成的二维矩阵内，找到只包含 '1' 的最大正方形，并返回其面积。
 * 
 * 示例 1：
 * 输入：matrix =
 * [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]
 * 输出：4
 * 
 * 示例 2：
 * 输入：matrix = [["0","1"],["1","0"]]
 * 输出：1
 * 
 * 示例 3：
 * 输入：matrix = [["0"]]
 * 输出：0
 * 
 * 提示：
 * m == matrix.length
 * n == matrix[i].length
 * matrix[i][j] 为 '0' 或 '1'
 */
class Solution {
    // dp[i][j]：以(i,j)为右下角的最大正方形的边长
    // dp[i-1][j] >= dp[i][j]-1 && dp[i][j-1] >= dp[i][j]-1 && dp[i-1][j-1] >=
    // dp[i][j]-1
    // ==> dp[i][j] <= min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])+1
    // 反证法 ==> dp[i][j] >= min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])+1
    // 最终有：dp[i][j] = min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])+1
    public int maximalSquare(char[][] matrix) {
        int n = matrix.length;
        int m = matrix[0].length;
        int[][] dp = new int[n][m];
        int ans = 0;
        for (int i = 0; i < n; i++) {
            dp[i][0] = (matrix[i][0] == '1') ? 1 : 0;
            ans = Math.max(ans, dp[i][0]);
        }
        for (int j = 0; j < m; j++) {
            dp[0][j] = (matrix[0][j] == '1') ? 1 : 0;
            ans = Math.max(ans, dp[0][j]);
        }
        for (int i = 1; i < n; i++) {
            for (int j = 1; j < m; j++) {
                if (matrix[i][j] == '1') {
                    dp[i][j] = Math.min(Math.min(dp[i - 1][j], dp[i][j - 1]), dp[i - 1][j - 1]) + 1;
                    ans = Math.max(ans, dp[i][j]);
                }
            }
        }
        // 返回面积
        return ans * ans;
    }
}
```





### [72] 编辑距离
```Java
/*
 * 给你两个单词 word1 和 word2， 请返回将 word1 转换成 word2 所使用的最少操作数  。
 * 你可以对一个单词进行如下三种操作：
 * 
 * 插入一个字符
 * 删除一个字符
 * 替换一个字符
 * 
 * 示例 1：
 * 输入：word1 = "horse", word2 = "ros"
 * 输出：3
 * 解释：
 * horse -> rorse (将 'h' 替换为 'r')
 * rorse -> rose (删除 'r')
 * rose -> ros (删除 'e')
 * 
 * 示例 2：
 * 输入：word1 = "intention", word2 = "execution"
 * 输出：5
 * 解释：
 * intention -> inention (删除 't')
 * inention -> enention (将 'i' 替换为 'e')
 * enention -> exention (将 'n' 替换为 'x')
 * exention -> exection (将 'n' 替换为 'c')
 * exection -> execution (插入 'u')
 * 
 * 提示：
 * 0 <= word1.length, word2.length <= 500
 * word1 和 word2 由小写英文字母组成
 */
class Solution {
    /*
    状态表示：dp[i][j]
        集合：将 A[1～i] 变成 B[1～j] 的所有按顺序操作的方案
        属性：min

    状态计算（本质3种）：
        对A进行删除操作 前提：A[1～i-1] = B[1～j]   即 dp[i][j]=dp[i-1][j]+1
        对A进行添加操作 前提：A[1～i] = B[1～j-1]   即 dp[i][j]=dp[i][j-1]+1
        对A进行修改操作 前提：A[1～i-1] = B[1～j-1] 即 dp[i][j]=dp[i-1][j-1]+1 或者 dp[i][j]=dp[i-1][j-1]+0
        对B进行删除操作 前提：A[1～i] = B[1～j-1]   即 dp[i][j]=dp[i][j-1]+1
        对B进行添加操作 前提：A[1～i-1] = B[1～j]   即 dp[i][j]=dp[i-1][j]+1
        对B进行修改操作 前提：A[1～i-1] = B[1～j-1] 即 dp[i][j]=dp[i-1][j-1]+1 或者 dp[i][j]=dp[i-1][j-1]+0
     */
    public int minDistance(String word1, String word2) {
        String a = " " + word1;
        String b = " " + word2;
        int n = a.length();
        int m = b.length();
        int[][] dp = new int[n][m];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                dp[i][j] = Integer.MAX_VALUE;
            }
        }
        for (int i = 0; i < n; i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j < m; j++) {
            dp[0][j] = j;
        }
        for (int i = 1; i < n; i++) {
            for (int j = 1; j < m; j++) {
                int t1 = dp[i - 1][j] + 1;
                int t2 = dp[i][j - 1] + 1;
                int t3 = t1 > t2 ? t2 : t1;
                if (a.charAt(i) == b.charAt(j)) {
                    t3 = Math.min(t3, dp[i - 1][j - 1]);
                } else {
                    t3 = Math.min(t3, dp[i - 1][j - 1] + 1);
                }
                dp[i][j] = t3;
            }
        }
        return dp[n - 1][m - 1];
    }
}
```





### [121] 买卖股票的最佳时机
```Java
/*
 * 给定一个数组 prices ，它的第 i 个元素 prices[i] 表示一支给定股票第 i 天的价格。
 * 你只能选择 某一天 买入这只股票，并选择在 未来的某一个不同的日子 卖出该股票。设计一个算法来计算你所能获取的最大利润。
 * 返回你可以从这笔交易中获取的最大利润。如果你不能获取任何利润，返回 0 。
 * 
 * 示例 1：
 * 输入：[7,1,5,3,6,4]
 * 输出：5
 * 解释：在第 2 天（股票价格 = 1）的时候买入，在第 5 天（股票价格 = 6）的时候卖出，最大利润 = 6-1 = 5 。
 * 注意利润不能是 7-1 = 6, 因为卖出价格需要大于买入价格；同时，你不能在买入前卖出股票。
 * 
 * 示例 2：
 * 输入：prices = [7,6,4,3,1]
 * 输出：0
 * 解释：在这种情况下, 没有交易完成, 所以最大利润为 0。
 */
class Solution {
    // 第 i 天卖出 ---> 前 i-1 天的最小值
    public int maxProfit(int[] prices) {
        int ans = 0;
        int tmp = Integer.MAX_VALUE;
        for (int i = 0; i < prices.length; i++) {
            ans = Math.max(ans, prices[i] - tmp);
            tmp = Math.min(tmp, prices[i]);
        }
        return ans;
    }
}
```


### [122] 买卖股票的最佳时机 II
```Java
/*
 * 给你一个整数数组 prices ，其中 prices[i] 表示某支股票第 i 天的价格。
 * 在每一天，你可以决定是否购买和/或出售股票。你在任何时候 最多 只能持有 一股 股票。
 * 然而，你可以在 同一天多次买卖该股票，但要确保你持有的股票不超过一股。
 * 返回 你能获得的 最大 利润 。
 * 
 * 示例 1：
 * 输入：prices = [7,1,5,3,6,4]
 * 输出：7
 * 解释：在第 2 天（股票价格 = 1）的时候买入，在第 3 天（股票价格 = 5）的时候卖出, 这笔交易所能获得利润 = 5 - 1 = 4。
 * 随后，在第 4 天（股票价格 = 3）的时候买入，在第 5 天（股票价格 = 6）的时候卖出, 这笔交易所能获得利润 = 6 - 3 = 3。
 * 最大总利润为 4 + 3 = 7 。
 * 
 * 示例 2：
 * 输入：prices = [1,2,3,4,5]
 * 输出：4
 * 解释：在第 1 天（股票价格 = 1）的时候买入，在第 5 天 （股票价格 = 5）的时候卖出, 这笔交易所能获得利润 = 5 - 1 = 4。
 * 最大总利润为 4 。
 * 
 * 示例 3：
 * 输入：prices = [7,6,4,3,1]
 * 输出：0
 * 解释：在这种情况下, 交易无法获得正利润，所以不参与交易可以获得最大利润，最大利润为 0。
 * 
 * 提示：
 * 1 <= prices.length <= 3 * 10^4
 * 0 <= prices[i] <= 10^4
 */
class Solution {
    // 以每天为单位进行交易
    // 只取大于 0 的交易
    public int maxProfit(int[] prices) {
        int ans = 0;
        for (int i = 0; i < prices.length; i++) {
            if (i + 1 < prices.length) {
                if (prices[i + 1] > prices[i]) {
                    ans += prices[i + 1] - prices[i];
                }
            }
        }
        return ans;
    }
}
```


### [123] 买卖股票的最佳时机 III
```Java
/*
 * 给定一个数组，它的第 i 个元素是一支给定的股票在第 i 天的价格。
 * 设计一个算法来计算你所能获取的最大利润。你最多可以完成 两笔 交易。
 * 注意：你不能同时参与多笔交易（你必须在再次购买前出售掉之前的股票）。
 * 
 * 示例 1:
 * 输入：prices = [3,3,5,0,0,3,1,4]
 * 输出：6
 * 解释：在第 4 天（股票价格 = 0）的时候买入，在第 6 天（股票价格 = 3）的时候卖出，这笔交易所能获得利润 = 3-0 = 3 。
 * 随后，在第 7 天（股票价格 = 1）的时候买入，在第 8 天 （股票价格 = 4）的时候卖出，这笔交易所能获得利润 = 4-1 = 3 。
 * 
 * 示例 2：
 * 输入：prices = [1,2,3,4,5]
 * 输出：4
 * 解释：在第 1 天（股票价格 = 1）的时候买入，在第 5 天 （股票价格 = 5）的时候卖出, 这笔交易所能获得利润 = 5-1 = 4 。   
 * 注意你不能在第 1 天和第 2 天接连购买股票，之后再将它们卖出。   
 * 因为这样属于同时参与了多笔交易，你必须在再次购买前出售掉之前的股票。
 * 
 * 示例 3：
 * 输入：prices = [7,6,4,3,1] 
 * 输出：0 
 * 解释：在这个情况下, 没有交易完成, 所以最大利润为 0。
 * 
 * 示例 4：
 * 输入：prices = [1]
 * 输出：0
 */
class Solution {
    // 前后缀分解
    public int maxProfit(int[] prices) {
        int n = prices.length;

        // f[i]：前 i 天（0~i）只买卖一次的最大收益
        // 前缀：要知道 i 左边的最小值 → 从左向右维护最小值
        int[] f = new int[n];
        int valueMin = prices[0];
        for (int i = 1; i < n; i++) {
            valueMin = Math.min(valueMin, prices[i - 1]);
            f[i] = Math.max(f[i - 1], prices[i] - valueMin);
        }

        // g[i]：从第 i 天到最后一天，只买卖一次的最大收益
        // 后缀：要知道 i 右边的最大值 → 从右向左维护最大值
        int[] g = new int[n];
        int valueMax = prices[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            valueMax = Math.max(valueMax, prices[i + 1]);
            g[i] = Math.max(g[i + 1], valueMax - prices[i]);
        }

        // 枚举分界点：第一次交易在 i 之前，第二次在 i 之后
        int ans = 0;
        for (int i = 0; i < n; i++) {
            ans = Math.max(ans, f[i] + g[i]);
        }
        return ans;
    }
}
```


### [188] 买卖股票的最佳时机 IV
```Java
/*
 * 给你一个整数数组 prices 和一个整数 k ，其中 prices[i] 是某支给定的股票在第 i 天的价格。
 * 设计一个算法来计算你所能获取的最大利润。你最多可以完成 k 笔交易。也就是说，你最多可以买 k 次，卖 k 次。
 * 注意：你不能同时参与多笔交易（你必须在再次购买前出售掉之前的股票）。
 * 
 * 示例 1：
 * 输入：k = 2, prices = [2,4,1]
 * 输出：2
 * 解释：在第 1 天 (股票价格 = 2) 的时候买入，在第 2 天 (股票价格 = 4) 的时候卖出，这笔交易所能获得利润 = 4-2 = 2 。
 * 
 * 示例 2：
 * 输入：k = 2, prices = [3,2,6,5,0,3]
 * 输出：7
 * 解释：在第 2 天 (股票价格 = 2) 的时候买入，在第 3 天 (股票价格 = 6) 的时候卖出, 这笔交易所能获得利润 = 6-2 = 4 。
 * ⁠    随后，在第 5 天 (股票价格 = 0) 的时候买入，在第 6 天 (股票价格 = 3) 的时候卖出, 这笔交易所能获得利润 = 3-0 = 3 。
 * 
 * 提示：
 * 1 <= k <= 100
 * 1 <= prices.length <= 1000
 * 0 <= prices[i] <= 1000
 */
class Solution {
    public int maxProfit(int k, int[] prices) {
        int n = prices.length;
        // dp[i][j][0]：第 i 天结束，最多 j 次交易，不持有股票
        // dp[i][j][1]：第 i 天结束，最多 j 次交易，持有股票
        int[][][] dp = new int[n + 1][k + 1][2];
        // dp[0][i][0]：第 0 天结束，最多 i 次交易，不持有股票
        // dp[0][i][1]：第 0 天结束，最多 i 次交易，持有股票
        for (int i = 0; i <= k; i++) {
            dp[0][i][0] = 0;
            dp[0][i][1] = Integer.MIN_VALUE;
        }
        // dp[i][0][0]：第 i 天结束，最多 0 次交易，不持有股票
        // dp[i][0][1]：第 i 天结束，最多 0 次交易，持有股票
        for (int i = 0; i <= n; i++) {
            dp[i][0][0] = 0;
            dp[i][0][1] = Integer.MIN_VALUE;
        }
        // 枚举每一天
        for (int i = 1; i <= n; i++) {
            // 枚举交易次数
            for (int j = 1; j <= k; j++) {
                // 今天不持有：
                // 1. 昨天就不持有，今天不动
                // 2. 昨天持有，今天卖出，收益 + prices[i-1]
                dp[i][j][0] = Math.max(
                        dp[i - 1][j][0],
                        dp[i - 1][j][1] + prices[i - 1]);
                // 今天持有：
                // 1. 昨天就持有，今天不动
                // 2. 昨天不持有，今天买入，消耗一次交易额度，所以来自 j-1
                dp[i][j][1] = Math.max(
                        dp[i - 1][j][1],
                        dp[i - 1][j - 1][0] - prices[i - 1]);
            }
        }
        return Math.max(dp[n][k][0], dp[n][k][1]);
    }
}
```


### [198] 打家劫舍
```Java
/*
 * 你是一个专业的小偷，计划偷窃沿街的房屋。
 * 每间房内都藏有一定的现金，影响你偷窃的唯一制约因素就是相邻的房屋装有相互连通的防盗系统，
 * 如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警。
 * 给定一个代表每个房屋存放金额的非负整数数组，计算你 不触动警报装置的情况下 ，一夜之内能够偷窃到的最高金额。
 * 
 * 示例 1：
 * 输入：[1,2,3,1]
 * 输出：4
 * 解释：偷窃 1 号房屋 (金额 = 1) ，然后偷窃 3 号房屋 (金额 = 3)。
 * 偷窃到的最高金额 = 1 + 3 = 4 。
 * 
 * 示例 2：
 * 输入：[2,7,9,3,1]
 * 输出：12
 * 解释：偷窃 1 号房屋 (金额 = 2), 偷窃 3 号房屋 (金额 = 9)，接着偷窃 5 号房屋 (金额 = 1)。
 * 偷窃到的最高金额 = 2 + 9 + 1 = 12 。
 */
class Solution {
    public int rob(int[] nums) {
        int n = nums.length;
        // dp[i][0]：当前偷到第i个房间，并且不偷第i个房间的金额值的集合
        // dp[i][1]：当前偷到第i个房间，并且偷第i个房间的金额值的集合
        // 性质：max
        // int[][] dp = new int[n][2];
        // dp[0][0] = 0;
        // dp[0][1] = nums[0];
        // 由于dp[i]只与dp[i-1]有关，因此无需开数组
        int f = 0;
        int g = nums[0];
        int ans = Math.max(f, g);
        for (int i = 1; i < n; i++) {
            int tmp1 = Math.max(f, g);
            int tmp2 = f + nums[i];
            ans = Math.max(tmp1, tmp2);
            f = tmp1;
            g = tmp2;
        }
        return ans;
    }
}
```


### [213] 打家劫舍 II
```Java
/*
 * 你是一个专业的小偷，计划偷窃沿街的房屋，每间房内都藏有一定的现金。
 * 这个地方所有的房屋都 围成一圈，这意味着第一个房屋和最后一个房屋是紧挨着的。
 * 同时，相邻的房屋装有相互连通的防盗系统，如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警 。
 * 给定一个代表每个房屋存放金额的非负整数数组，计算你 在不触动警报装置的情况下 ，今晚能够偷窃到的最高金额。
 * 
 * 示例 1：
 * 输入：nums = [2,3,2]
 * 输出：3
 * 解释：你不能先偷窃 1 号房屋（金额 = 2），然后偷窃 3 号房屋（金额 = 2）, 因为他们是相邻的。
 * 
 * 示例 2：
 * 输入：nums = [1,2,3,1]
 * 输出：4
 * 解释：你可以先偷窃 1 号房屋（金额 = 1），然后偷窃 3 号房屋（金额 = 3）。
 * 偷窃到的最高金额 = 1 + 3 = 4 。
 * 
 * 示例 3：
 * 输入：nums = [1,2,3]
 * 输出：3
 * 
 * 提示：
 * 1 <= nums.length <= 100
 * 0 <= nums[i] <= 1000
 */
class Solution {
    public int rob(int[] nums) {
        int n = nums.length;
        if (n == 0) {
            return 0;
        }
        if (n == 1) {
            return nums[0];
        }
        if (n == 2) {
            return Math.max(nums[0], nums[1]);
        }
        // 不选 nums[0]：nums[1]...nums[n-1] 可以选也可以不选
        // 范围：[1,n-1]
        int ans1 = robRange(nums, 1, n - 1);
        // 选 nums[0]：nums[1] 和 nums[n-1] 都不可以选
        // 范围：[2,n-2]
        int ans2 = nums[0] + robRange(nums, 2, n - 2);
        return Math.max(ans1, ans2);
    }

    // 范围：[L,R]
    public int robRange(int[] nums, int L, int R) {
        if (L > R) {
            return 0;
        }
        int f = 0;
        int g = nums[L];
        int ans = Math.max(f, g);
        for (int i = L + 1; i <= R; i++) {
            int tmp1 = Math.max(f, g);
            int tmp2 = f + nums[i];
            ans = Math.max(tmp1, tmp2);
            f = tmp1;
            g = tmp2;
        }
        return ans;
    }
}
```


### [322] 零钱兑换
```Java
/*
 * 给你一个整数数组 coins ，表示不同面额的硬币；以及一个整数 amount ，表示总金额。
 * 计算并返回可以凑成总金额所需的 最少的硬币个数 。如果没有任何一种硬币组合能组成总金额，返回 -1 。
 * 你可以认为每种硬币的数量是无限的。
 * 
 * 示例 1：
 * 输入：coins = [1, 2, 5], amount = 11
 * 输出：3 
 * 解释：11 = 5 + 5 + 1
 * 
 * 示例 2：
 * 输入：coins = [2], amount = 3
 * 输出：-1
 * 
 * 示例 3：
 * 输入：coins = [1], amount = 0
 * 输出：0
 * 
 * 提示：
 * 1 <= coins.length <= 12
 * 1 <= coins[i] <= 2^31 - 1
 * 0 <= amount <= 10^4
 */
class Solution {
    // 完全背包问题
    public int coinChange(int[] coins, int amount) {
        int n = coins.length;
        // dp[j]：在所有硬币里面取，总面额为 j 的硬币个数
        // 性质：min
        int[] dp = new int[amount + 1];
        // 凑成 amount 最多要 amount 个硬币（全用值为1），所以 amount+1 就相当于无穷大
        Arrays.fill(dp, amount + 1);
        // 凑成金额 0 需要 0 个硬币
        dp[0] = 0;
        // 遍历所有硬币（物品）
        for (int i = 0; i < n; i++) {
            // 完全背包：内层正序遍历金额
            for (int j = coins[i]; j <= amount; j++) {
                // 状态转移：min(不选当前硬币，选当前硬币)
                dp[j] = Math.min(dp[j], dp[j - coins[i]] + 1);
            }
        }
        // 如果 dp[amount] 依然是初始的无穷大，说明无法凑出该金额
        return dp[amount] == amount + 1 ? -1 : dp[amount];
    }
}
```

### [518] 零钱兑换 II
```Java
/*
 * 给你一个整数数组 coins 表示不同面额的硬币，另给一个整数 amount 表示总金额。
 * 请你计算并返回可以凑成总金额的硬币组合数。如果任何硬币组合都无法凑出总金额，返回 0 。
 * 假设每一种面额的硬币有无限个。 
 * 题目数据 保证 最终 结果符合 32 位 带符号整数。
 * 
 * 示例 1：
 * 输入：amount = 5, coins = [1, 2, 5]
 * 输出：4
 * 解释：有四种方式可以凑成总金额：
 * 5=5
 * 5=2+2+1
 * 5=2+1+1+1
 * 5=1+1+1+1+1
 * 
 * 示例 2：
 * 输入：amount = 3, coins = [2]
 * 输出：0
 * 解释：只用面额 2 的硬币不能凑成总金额 3 。
 * 
 * 示例 3：
 * 输入：amount = 10, coins = [10] 
 * 输出：1
 * 
 * 提示：
 * 1 <= coins.length <= 300
 * 1 <= coins[i] <= 5000
 * coins 中的所有值 互不相同
 * 0 <= amount <= 5000
 */
class Solution {
    // 完全背包问题
    public int change(int amount, int[] coins) {
        int n = coins.length;
        // dp[j]：在所有硬币里面取，总面额为 j 的硬币个数
        // 性质：count
        int[] dp = new int[amount + 1];
        // 凑成金额 0 需要 0 个硬币，这是一种方案
        dp[0] = 1;
        // 遍历所有硬币（物品）
        for (int i = 0; i < n; i++) {
            // 完全背包：内层正序遍历金额
            for (int j = coins[i]; j <= amount; j++) {
                // 状态转移：不选当前硬币，选当前硬币
                dp[j] += dp[j - coins[i]];
            }
        }
        return dp[amount];
    }
}
```




### [139] 单词拆分

![](20261210001.png)

```Java
/*
 * 给你一个字符串 s 和一个字符串列表 wordDict 作为字典。如果可以利用字典中出现的一个或多个单词拼接出 s 则返回 true。
 * 注意：不要求字典中出现的单词全部都使用，并且字典中的单词可以重复使用。
 * 
 * 示例 1：
 * 输入: s = "leetcode", wordDict = ["leet", "code"]
 * 输出: true
 * 解释: 返回 true 因为 "leetcode" 可以由 "leet" 和 "code" 拼接成。
 * 
 * 示例 2：
 * 输入: s = "applepenapple", wordDict = ["apple", "pen"]
 * 输出: true
 * 解释: 返回 true 因为 "applepenapple" 可以由 "apple" "pen" "apple" 拼接成。
 * 注意，你可以重复使用字典中的单词。
 * 
 * 示例 3：
 * 输入: s = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]
 * 输出: false
 * 
 * 提示：
 * 1 <= s.length <= 300
 * 1 <= wordDict.length <= 1000
 * 1 <= wordDict[i].length <= 20
 * s 和 wordDict[i] 仅由小写英文字母组成
 * wordDict 中的所有字符串 互不相同
 */
class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        s = " " + s;
        int n = s.length();
        // dp[i]：所有由 s[1...i] 拆分成 wordDict 中元素的方案的集合
        // 属性：是否能拆分成功
        boolean[] dp = new boolean[n];
        // 哈希表
        Set<String> set = new HashSet<>();
        for (String word : wordDict) {
            set.add(word);
        }
        dp[0] = true;
        for (int i = 1; i < n; i++) {
            for (int j = 1; j <= i; j++) {
                String tmp = s.substring(j, i + 1);
                if (set.contains(tmp)) {
                    dp[i] = dp[i] || dp[j - 1];
                }
            }
        }
        return dp[n - 1];
    }
}
```


