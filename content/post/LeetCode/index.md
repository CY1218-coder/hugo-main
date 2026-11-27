+++
title = 'LeetCodeHot'
date = 2026-08-31T10:10:00+08:00
draft = false
categories = ["算法"]
tags = []
+++


## 排序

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



## 一维数组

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


## 搜索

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



