const Node = (data, left, right) => {
  return {data, left, right}
}



const Tree = (array) => {
  return {root: buildTree(array)};
}

//merge function that merges the broken down pieces and puts them into an array
const merge = (left, right) => {
  let result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
};

// sorting function that breaks down the array
const sort = (array) => {
  if (array.length <= 1) return array;

  let mid = Math.floor(array.length / 2);
  let left = array.slice(0, mid);
  let right = array.slice(mid);

  let leftSide = sort(left);
  let rightSide = sort(right);

  return merge(leftSide, rightSide);
};

//removes duplicates 
const unique = (array) => {

  
  return array.filter((value, index) => index === 0 || value !== array[index - 1]);
};



const buildTree = (array) => {
  
  const sortedArray = unique(sort(array))
  
  const build = (arr) => {
  if(arr.length < 1) return null
  
  let mid = Math.floor(arr.length / 2)
  let left = arr.slice(0, mid)
  let right = arr.slice(mid + 1)
  
  let rightSide = build(right)
  let leftSide = build(left)
  
  let node = Node(arr[mid], leftSide, rightSide)
  
  return node
    
    
  }
  
  return build(sortedArray)
  
}


const includes = (value, node = tree.root) => {
  // base case 1: empty subtree — value not found
    if (node === null) {
    return false
  }

  // base case 2: found it
  if (value === node.data) {
    return true
  }

  // recursive case: decide which side to search
  if (value < node.data) {
    return includes(value, node.left);
  } else {
    return includes(value, node.right);
  }
}


//inserts node in tree 
const insert = (value, node = tree.root) => {
  
  if(node === null) {
    return Node(value, null, null)
  }
  
  if(value === node.data) {
    return node 
  }
  
  if(value < node.data) {
    node.left = insert(value, node.left)
  }else {
    node.right = insert(value, node.right)
  }
  
  return node
}


const deleteItems = (value, node = tree) => {
  if(node === null) return null
  
  if(value < node.data) {
    node.left = deleteItems(value, node.left)
  }else if(value > node.data) {
    node.right = deleteItems(value, node.right)
  }else {
    if(node.left === null) return node.right
    if(node.right === null) return node.left
  }
  
  
  
  
  return node
}











/*
  deleteItem(value, node = this.root) {
  if (node === null) return null;

  if (value < node.data) {
    node.left = this.deleteItem(value, node.left);
  } else if (value > node.data) {
    node.right = this.deleteItem(value, node.right);
  } else {
    // found the node to delete
    if (node.left === null) return node.right;
    if (node.right === null) return node.left;

    // two children: find successor (min of right subtree)
    let successor = node.right;
    while (successor.left !== null) successor = successor.left;

    node.data = successor.data;
    node.right = this.deleteItem(successor.data, node.right);
  }
  return node;
}
*/
//visually displays the 
const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}



let tree = Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324])



deleteItems(6345, tree.root)

prettyPrint(tree.root)
