/**
 * @param {string} s
 * @return {string}
 */

class Node {
    constructor(val) {
        this.val = val
        this.next = null
    }
}

class MyStack {
    constructor() {
        this.head = null
    }

    push(val) {
        const newNode = new Node(val)

        if (this.isEmpty()) {
            this.head = newNode
        } else {
            newNode.next = this.head
            this.head = newNode
        }
    }

    peek() {
        if (this.isEmpty()) return
        
        return this.head.val
    }

    pop() {
        if (this.isEmpty()) return

        const item = this.head.val
        this.head = this.head.next

        return item
    }

    isEmpty() {
        return this.head === null
    }

    print() {
        let curr = this.head
        let res = ""

        while (curr) {
            res += curr.val + " -> "
            curr = curr.next
        }

        console.log(res, 'null')
    }
}

var removeOuterParentheses = function(s) {
    const n = s.length
    const groups = []
    const stack = new MyStack()
    let res = ""

    // s = "(()())(())(()(()))"

    let group = ""
    for (let i = 0; i < n; i++) {
        if (stack.peek() === "(" && s[i] === ")") {
            group += s[i]
            stack.pop()
        } else {
            group += s[i]
            stack.push(s[i])
        }

        if (i !== 0 && stack.isEmpty()) {
            res += group.substring(1, group.length - 1)
            groups.push(group)
            group = ""
        }
    }

    // console.log(res)
    return res
};