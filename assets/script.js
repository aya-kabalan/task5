// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
function reversed(s){
let a=""
for(let i=s.length-1;i>=0 ;i--){
    a+=s[i]
}
    return a}
console.log(reversed("javascript"))
// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
function palindrome(x){
let n=""
for(let i=x.length-1;i>=0 ;i--){
    n+=x[i]
}
    if (n==x){
        return true
    }else {
        return false
    }}
console.log(palindrome("madam"))
console.log(palindrome("hello"))

// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
function max(y){
    let s=y[0]
    for(let i=1;i<y.length;i++){
        if(y[i] >s){
            s=y[i]}
        
    }
    return s
}
console.log(max([1,5,3,9,2]))
// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
function factorial(x){
    if(x==1){
        return x
    }else{
        y=x*factorial(x-1)
        
    }
    return y
}
console.log(factorial(5))
// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)
function prime(m){
    if(m<=1){
        return false
    }else{
        for(let i=2;i<=m;i++){
            if(m%i==0){
                return false
            }
        return true
        }
    }
}
console.log(prime(7))
console.log(prime(10))
// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
function remove(n){
    let x=new Array(n.length)
    let y=0
    for(let i=0;i<n.length;i++){
        let found=false
        for(let j=0;j<y;j++){
        if(n[i]==x[j]){
            found=true
            break
        }}
        if(!found){
            x[y]=n[i]
                ++y
        }}
    
    let out=[y]
    for(let i=0;i<y;i++){
        out[i]=x[i]
    }
    return out
}
console.log(remove([1,2,2,3,4,4,5]))

// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55
function find(z){
    for(let i=0;i<z.length;i++){
        if(z[i]!=i+1){
            return i+1   
    }
}
}
console.log(find([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100]))
// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
function capitalized(s){
    let r=""
    let d=true
    let small= ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
    let big=["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
    for(let i=0;i<s.length;i++){
        let w=s[i]
        if(w==" "){
            r+=w
            d=true
        }else if(d==true){
            for(let j=0;j<small.length;j++){
                if(w==small[j]){
                    r+=big[j]
                    break;}
            }
        }
    }
    return r
}
console.log(capitalized("hello world from javascript"))




// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
function anagram(a,b){
    if(a.length!==b.length)
        return false 
    let g={}
    for(let i =0;i<a.length;i++){
        let c=a[i]
        g[c]=(g[c])+1
    }
        for(j=0;j<b.length;j++){
            let c=b[j]
            if(!g[c])
                return false
            --g[c]

            }
            return true

    }
    console.log(anagram("listen","silent"))
    console.log(anagram("hello","world"))
// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function takes(a,b){
    let w=[]
    let d=[]
    for(let i=0;i<a.length;i++){
    d[d.length]=a[i]
    if(d.length==b){
        w[w.length]=d
        d=[]
    }
    }
    if(d.length>0){
        w[w.length]=d
    }
    return w
}
console.log(takes([1,2,3,4,5,6,7],3))

// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function pair(a,b){
    for(let i=0;i<a.length;i++){
        let x=a[i]
        for(let j=i+1;j<a.length;j++){
            if(x+a[j]==b){
                return [x,a[j]]
            }
        }
    }
    return null
}
console.log(pair([10,5,2,7,8,3],10))


// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
function rotate(l){
    let y=l[0]
    let u=l[1]
    for(let i=0;i<l.length-2;i++){
        l[i]=l[i+2]}
    l[l.length-2]=y
    l[l.length-1]=u
    return l

    }
console.log(rotate([1,2,3,4,5]))

// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
function two(arr1,arr2){
    let arr=[]
    for(let i=0;i<arr1.length;i++){
        for(let j=0;j<arr2.length;j++){
            if(arr1[i]==arr2[j]){
                arr[arr.length]=arr1[i]
            }
        }
    }
    return arr
}
console.log(two([1,2,3,4],[3,4,5,6]))


// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }
function count(z){
    let c
    let q
    for(let i=0;i<z.length;i++){
        q=z[i]
        c=0
        for(let j=0;j<z.length;j++){
            if(q==z[j]){
                ++c}
        }
        console.log(q+":"+c)
    }
}
count("hello")


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
let a=[1, [2, 3], [4, [5, 6]]]
function flatten(a){
    let p=[]
    for(let i=0;i<a.length;i++){
        let t=a[i]
        let s=false
        if(t[0]!==undefined){
            s=true
        }
        if(s){
            let f=flatten(t)
            for(let j=0;f[j]!==undefined;j++){
                p[p.length]=f[j]
            }
        }else{
            p[p.length]=t
        }
        }
    
    return p
}
console.log(flatten(a))

// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
function longest(s){
    let l=[]
    let f=[]
    let x=0
    let w=""
    let maxw=0
    for(let i=0;i<s.length;i++){
        if(s[i] !== " "){
            ++x
            w+=s[i]}else{
        l[l.length]=x
        f[f.length]=w
        x=0
        w=" "
    }
}
l[l.length]=x
f[f.length]=w
for(let i=1;i<l.length;i++){
    if(l[i]>l[maxw])
        maxw=i
}
return f[maxw]}
console.log(longest("the quick brown fox jumped over the lazy dog"))

// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function most(z){
    let c
    let q
    let p=[]
    let k=0
    for(let i=0;i<z.length;i++){
        q=z[i]
        c=0
        for(let j=0;j<z.length;j++){
            if(q==z[j]){
                ++c}
        }
        p[p.length]=c}
        for(let i=1;i<p.length;i++){
            if(p[i] > p[k]){
                k=i
            }
        }
        return z[k]
    }
console.log(most([1,2,3,2,2,4,5,2]))
console.log(most(['a', 'b', 'c', 'a', 'b', 'a']))


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)
let p=[{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
function sort(a){
    for(let i=0;i<a.length-1;i++){
        for(let j=0;j<a.length-1;j++){
            if(a[j].age>a[j+1].age){
                let t=a[j]
                a[j]=a[j+1]
                a[j+1]=t
            }
    }
    }
    return a
}
console.log(sort(p))
// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
function first(s){
    let h
    let d 
    for(let i=0;i<s.length;i++){
        h=s[i]
        d=0
        for(let j=0;j<s.length;j++){
            if(h==s[j]){
                ++d}}
                if(d==1){
                    return h}
                }
                return null
    }
console.log(first("swiss"))
console.log(first("aabbcc"))

// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
function Symmetric(a,b){
    let v=[]
    for(let i=0;i<a.length;i++){
        let f=false
        for(let j=0;j<b.length;j++){
            if(a[i]==b[j]){ 
                f=true
                break}
        }
        if(!f){
            v[v.length]=a[i]
        }
    }
        for(let i=0;i<b.length;i++){
        let f=false
        for(let j=0;j<a.length;j++){
            if(b[i]==a[j]){ 
                f=true
                break}
        }
        if(!f){
            v[v.length]=b[i]
        }
    }
    return v  
}
console.log(Symmetric([1,2,3],[3,4,5]))





