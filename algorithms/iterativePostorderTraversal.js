const tree = {
  val: 1,
  left: {
    val: 2,
    left: {
      val: 4,
      left: null,
      right: null
    },
    right: {
      val: 5,
      left: null,
      right: null
    }
  },
  right: {
    val: 3,
    left: {
      val: 6,
      left: null,
      right: null
    },
    right: {
      val: 7,
      left: null,
      right: null
    }
  }
};

function iterativePostorderTraversal(root) {
  const result = [];

  const stack1 = [root];
  const stack2 = [];

  while (stack1.length > 0) {
    const current = stack1.pop();
    stack2.push(current);

    if (current.left) {
      stack1.push(current.left);
    }

    if (current.right) {
      stack1.push(current.right);
    }
  }

  while (stack2.length > 0) {
    result.push(stack2.pop().val);
  }

  return result;
}

console.log(iterativePostorderTraversal(tree));
