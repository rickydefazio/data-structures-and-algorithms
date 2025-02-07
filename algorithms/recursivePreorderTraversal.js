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

function recursivePreorderTraversal(root) {
  const result = [];

  const dfs = node => {
    if (node === null) return;

    result.push(node.val);

    dfs(node.left);
    dfs(node.right);
  };

  dfs(root);

  return result;
}

console.log(recursivePreorderTraversal(tree));
