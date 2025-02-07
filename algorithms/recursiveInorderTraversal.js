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

function recursiveInorderTraversal(root) {
  const result = [];

  const dfs = node => {
    if (node === null) return;

    dfs(node.left);

    result.push(node.val);

    dfs(node.right);
  };

  dfs(root);

  return result;
}

console.log(recursiveInorderTraversal(tree));
