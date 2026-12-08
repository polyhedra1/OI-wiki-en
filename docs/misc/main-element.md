author: SDLTF, Ethkuil

## Problem Introduction

Given a sequence of $n$ elements, guaranteed to contain an element $a$ that appears **strictly more than** $n/2$ times, find this element.

## Approach

### Offline Algorithm

If the entire sequence is known beforehand, a natural idea is to count the occurrences of each element in the sequence, and the one with an occurrence count greater than $n/2$ is the majority element. We can create a bucket to count the occurrences of each type of element and output the element whose count exceeds $n/2$.

However, using a bucket for counting does not yield optimal space efficiency. Obviously, if a majority element exists in the sequence, then after sorting, the element at index $\lfloor n/2\rfloor+1$ in the sequence must be the majority element. We can use [`nth_element`](https://en.cppreference.com/w/cpp/algorithm/nth_element.html) to find this element. This allows us to find the majority element in linear time complexity without introducing extra space.

### Online Algorithm

In some cases, we need to process streaming data online. We then need an algorithm that does not require knowing all the data in advance, but instead gradually computes the answer using only the data provided so far. **Boyer-Moore Majority Vote Algorithm** [^ref1] is an online algorithm that can solve the majority element problem.

Since the occurrence count of the majority element exceeds $n/2$, for a complete sequence, if we repeatedly cancel out one majority element and one non-majority element, the majority element will definitely remain at the end. Based on this, we can design an online algorithm to perform such cancellation operations. Let `val` and `cnt` be two variables representing the current majority element candidate and the number of remaining candidates if such cancellation operations were performed, respectively. Initially, set `cnt` to $0$. Each time an element is fetched from the data stream, if the current `cnt` is $0$, it means that the previous majority element candidates have been completely eliminated, and the currently recorded `val` is definitely not the majority element, so the current element is set as the new majority element candidate. Next, check whether the current element matches the majority element candidate. If it does, increment `cnt` by $1$; if not, this element should be canceled out with a majority element candidate, so decrement `cnt` by $1$. Repeat the above operations until the data stream is fully read, and `val` will be the majority element.

???+ warning "Note"
    When no majority element exists in the original data, the result given by this algorithm is incorrect. To determine whether a majority element exists in the sequence, one needs to read the data stream a second time, count the occurrences of `val`, and check whether it exceeds $n/2$.
    
    To re-read the data stream, you can choose to reset the input position indicator using library functions such as [`std::basic_istream<CharT,Traits>::seekg`](https://en.cppreference.com/w/cpp/io/basic_istream/seekg) (for stream input) or [`rewind`](https://en.cppreference.com/w/c/io/rewind), [`fseek`](https://en.cppreference.com/w/c/io/fseek) (for C-style input).

## Example Problems

???+ example "[Luogu P2397 yyy loves Maths VI (mode)](https://www.luogu.com.cn/problem/P2397)"
    Find the majority element of a given sequence.
    
    ??? note "Reference Code"
        ```cpp
        #include <cstdio>
        
        int main() {
          int n;
          scanf("%d", &n);
          int val, cnt = 0;
          while (n--) {
            int x;
            scanf("%d", &x);
            if (!cnt) val = x;
            (val == x) ? ++cnt : --cnt;
          }
          printf("%d\n", val);
          return 0;
        }
        ```

???+ example "[LeetCode 229. Majority Element II](https://leetcode.com/problems/majority-element-ii)"
    Given an integer array of size $n$, find all elements that appear more than $\lfloor n/3\rfloor$ times.
    
    ??? note "Reference Code"
        ```cpp
        class Solution {
         public:
          vector<int> majorityElement(vector<int>& nums) {
            // Change the 'cancel 2 different elements' of the majority vote algorithm to 'cancel 3 pairwise different elements'
            int maj1, maj2;
            int cnt1 = 0, cnt2 = 0;
            for (int num : nums) {
              if (num == maj1) {
                ++cnt1;
              } else if (num == maj2) {
                ++cnt2;
              } else if (cnt1 == 0) {
                maj1 = num;
                ++cnt1;
              } else if (cnt2 == 0) {
                maj2 = num;
                ++cnt2;
              } else {
                --cnt1;
                --cnt2;
              }
            }
        
            // Since the problem does not guarantee the existence of 2 elements appearing more than ⌊ n/3 ⌋ times, verification is required
            vector<int> ans;
            cnt1 = 0, cnt2 = 0;
            for (int num : nums) {
              if (num == maj1)
                ++cnt1;
              else if (num == maj2)
                ++cnt2;
            }
            int n = nums.size();
            if (cnt1 > n / 3) ans.push_back(maj1);
            if (cnt2 > n / 3) ans.push_back(maj2);
        
            return ans;
          }
        };
        ```

## References

[^ref1]: [Boyer–Moore majority vote algorithm - Wikipedia](https://en.wikipedia.org/wiki/Boyer%E2%80%93Moore_majority_vote_algorithm)
