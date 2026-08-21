import React, { useState } from "react";
import '../style/components/dashboard/personlisation/Quiz.scss'

// Initial tree structure
const initialTree = {
  id: "root",
  question: "Add Question",
  environmentURL: null,
  hideButton: true,
  disableQuestionButton: false,
  children: [],
};





//3rd
const TreeNode = ({
  node,
  onUpdate,
  onDelete,
  treeHeight,
  parentHasMultipleChildren,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newQuestion, setNewQuestion] = useState(node.question);
  const [envURL, setEnvURL] = useState(node.environmentURL || "");

  // Handle adding child nodes
  const handleAddChild = () => {
    if (!node.hasAddedAnswer) {
      // First time: add two child branches
      onUpdate(node.id, {
        children: [
          ...node.children,
          {
            id: `${node.id}-${node.children.length + 1}`,
            question: "Add Answer",
            environmentURL: null,
            children: [],
            hideButton: false,
          },
          {
            id: `${node.id}-${node.children.length + 2}`,
            question: "Add Answer",
            environmentURL: null,
            children: [],
            hideButton: false,
          },
        ],
        hasAddedAnswer: true, // Set the flag
      });
    } else {
      // Subsequent times: add only one child branch
      onUpdate(node.id, {
        children: [
          ...node.children,
          {
            id: `${node.id}-${node.children.length + 1}`,
            question: "Add Answer",
            environmentURL: null,
            children: [],
            hideButton: false,
          },
        ],
      });
    }
  };

  //handle Add Question
  const handleAddQuestion = () => {
    onUpdate(node.id, {
      disableQuestionButton: true, 
      children: [
        ...node.children,
        {
          id: `${node.id}-${node.children.length + 1}`,
          question: "Add Question",
          disableQuestionButton: false,
          children: [],
          hideButton: true,
        },
      ],
      hasAddedAnswer: true, // Set the flag
    });
  };
  

  
 

  // Handle adding environment URL
  const handleAddEnvURL = () => {
    onUpdate(node.id, { environmentURL: envURL });
  };

  return (
    <div
      // style={{ margin: "10px", border: "1px solid #ccc", padding: "10px", flex: "1 1 0" }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position:'relative' }}
    >
      <div
        className="abc"
        //  style={{ width: "125px" }}
        style={{ width: "125px", margin: "10px", padding: "10px" }}
      >
        <div>
          {/* Question Text */}
          {isEditing && (
            <div>
              <textarea
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                
              />
              <button
                onClick={() => {
                  onUpdate(node.id, { question: newQuestion });
                  setIsEditing(false);
                }}
              >
                Save
              </button>
            </div>
          ) }
          {/* { !isEditing && ( */}
          { (
            <>
              <span onClick={() => setIsEditing(true)}>{node.question}</span>
              {/* <button >Edit</button> */}
            </>
          )}

          {/* Add Environment URL */}
          {node.id !== "root" && !node.hideButton && (
            <div>
              <input
                type="text"
                placeholder="Add Environment URL"
                value={envURL}
                onChange={(e) => setEnvURL(e.target.value)}
              />
              <button onClick={handleAddEnvURL}>Save URL</button>
            </div>
          )}



          <div>
            {node.hideButton ? (
              <button onClick={handleAddChild}>Add Answer</button>
            ) : (
              <button onClick={handleAddQuestion} disabled={node.disableQuestionButton}>Add Question</button>
            )}
         

          {!node.hideButton ? parentHasMultipleChildren && (
            <button onClick={() => onDelete(node.id)}>Delete</button>
          ) : (
              <button onClick={() => onDelete(node.id)}>Delete</button>
            )}
             </div>
        </div>
      </div>

      {/* Recursive Children */}
      <div className={`${node.hideButton ? 'child' : 'child2'}`} style={{ display: "flex" }}>
        {node.children &&
          node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              onUpdate={onUpdate}
              onDelete={onDelete}
              treeHeight={treeHeight}
              parentHasMultipleChildren={node.children.length >= 3} // Pass down parent info
            />
          ))}
      </div>
    </div>
  );
};

// 2nd
// const TreeNode = ({
//   node,
//   onUpdate,
//   onDelete,
//   treeHeight,
//   parentHasMultipleChildren,
// }) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [newQuestion, setNewQuestion] = useState(node.question);
//   const [envURL, setEnvURL] = useState(node.environmentURL || "");

//   // Handle adding child nodes
//   const handleAddChild = () => {
//     if (!node.hasAddedAnswer) {
//       // First time: add two child branches
//       onUpdate(node.id, {
//         children: [
//           ...node.children,
//           {
//             id: `${node.id}-${node.children.length + 1}`,
//             question: "Add Answer",
//             environmentURL: null,
//             children: [],
//             hideButton: false,
//           },
//           {
//             id: `${node.id}-${node.children.length + 2}`,
//             question: "Add Answer",
//             environmentURL: null,
//             children: [],
//             hideButton: false,
//           },
//         ],
//         hasAddedAnswer: true, // Set the flag
//       });
//     } else {
//       // Subsequent times: add only one child branch
//       onUpdate(node.id, {
//         children: [
//           ...node.children,
//           {
//             id: `${node.id}-${node.children.length + 1}`,
//             question: "Add Question",
//             environmentURL: null,
//             children: [],
//             hideButton: false,
//           },
//         ],
//       });
//     }
//   };

//   //handle Add Question
//   const handleAddQuestion = () => {
//     onUpdate(node.id, {
//       children: [
//         ...node.children,
//         {
//           id: `${node.id}-${node.children.length + 1}`,
//           question: "Add Question",
//           children: [],
//           hideButton: true,
//         },
//       ],
//       hasAddedAnswer: true, // Set the flag
//     });
//   };

//   // Handle adding environment URL
//   const handleAddEnvURL = () => {
//     onUpdate(node.id, { environmentURL: envURL });
//   };

//   return (
//     <div
//       // style={{ margin: "10px", border: "1px solid #ccc", padding: "10px", flex: "1 1 0" }}
//       style={{ border: "1px solid #ccc" }}
//     >
//       <div
//         className="abc"
//         //  style={{ width: "125px" }}
//         style={{ width: "125px", margin: "10px", padding: "10px" }}
//       >
//         <div>
//           {/* Question Text */}
//           {isEditing ? (
//             <>
//               <textarea
//                 value={newQuestion}
//                 onChange={(e) => setNewQuestion(e.target.value)}
//               />
//               <button
//                 onClick={() => {
//                   onUpdate(node.id, { question: newQuestion });
//                   setIsEditing(false);
//                 }}
//               >
//                 Save
//               </button>
//             </>
//           ) : (
//             <>
//               <span>{node.question}</span>
//               <button onClick={() => setIsEditing(true)}>Edit</button>
//             </>
//           )}

//           {/* Add Environment URL */}
//           {node.id !== "root" && !node.hideButton && (
//             <div>
//               <input
//                 type="text"
//                 placeholder="Add Environment URL"
//                 value={envURL}
//                 onChange={(e) => setEnvURL(e.target.value)}
//               />
//               <button onClick={handleAddEnvURL}>Save URL</button>
//             </div>
//           )}

//           {/* Actions */}
//           <div>
//             {/* <button onClick={handleAddChild}>Add Answer</button> */}
//           </div>

//           {/* {node.id !== "root" &&  ( */}
//           <div>
//             {node.hideButton ? (
//               <button onClick={handleAddChild}>Add Answer</button>
//             ) : (
//               <button onClick={handleAddQuestion}>Add Question</button>
//             )}
//             {/* <button onClick={handleAddQuestion}>Add Question</button> */}
//           </div>
//           {/* )} */}

//           {!node.hideButton ? parentHasMultipleChildren && (
//             <button onClick={() => onDelete(node.id)}>Delete</button>
//           ) : (
//               <button onClick={() => onDelete(node.id)}>Delete</button>
//             )}
//           {/* {parentHasMultipleChildren && (
//             <button onClick={() => onDelete(node.id)}>Delete</button>
//           )} */}
//         </div>
//       </div>

//       {/* Recursive Children */}
//       <div style={{ display: "flex" }}>
//         {node.children &&
//           node.children.map((child) => (
//             <TreeNode
//               key={child.id}
//               node={child}
//               onUpdate={onUpdate}
//               onDelete={onDelete}
//               treeHeight={treeHeight}
//               parentHasMultipleChildren={node.children.length >= 3} // Pass down parent info
//             />
//           ))}
//       </div>
//     </div>
//   );
// };

// 1st
// const TreeNode = ({ node, onUpdate, onDelete, treeHeight }) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [newQuestion, setNewQuestion] = useState(node.question);
//   const [envURL, setEnvURL] = useState(node.environmentURL || "");
//   console.log("Tree Height (adjusted to nearest even):", treeHeight);
//   // Handle updates to question text
//   const handleUpdateQuestion = () => {
//     onUpdate(node.id, { question: newQuestion });
//     setIsEditing(false);
//   };

//   // Handle adding two child nodes
//   const handleAddChild = () => {
//     if (node.children.length === 0) {
//       onUpdate(node.id, {
//         children: [
//           {
//             id: `${node.id}-1`,
//             question: "Add Question",
//             environmentURL: null,
//             children: [],
//           },
//           {
//             id: `${node.id}-2`,
//             question: "Add Question",
//             environmentURL: null,
//             children: [],
//           },
//         ],
//       });
//     }
//   };

//   // Handle adding environment URL
//   const handleAddEnvURL = () => {
//     onUpdate(node.id, { environmentURL: envURL });
//   };

//   return (
//     <div style={{ margin: "10px", border: "1px solid #ccc", padding: "10px", flex: '1 1 0'  }}>
//       <div className="abc" style={{width: '125px'}}>
//         <div>
//            {/* Question Text */}
//         {isEditing ? (
//           <>
//             <textarea
//               value={newQuestion}
//               onChange={(e) => setNewQuestion(e.target.value)}
//             />
//             <button onClick={handleUpdateQuestion}>Save</button>
//           </>
//         ) : (
//           <>
//             <span>{node.question}</span>
//             <button onClick={() => setIsEditing(true)}>Edit</button>
//           </>
//         )}

//         {/* Add Environment URL */}
//         {node.id !== "root" && (
//         <div>
//           <input
//             type="text"
//             placeholder="Add Environment URL"
//             value={envURL}
//             onChange={(e) => setEnvURL(e.target.value)}
//           />
//           <button onClick={handleAddEnvURL}>Save URL</button>
//         </div>
//         )}

//         {/* Actions */}
//         <div>
//           <button onClick={handleAddChild}>Add Answer</button>
//           <button onClick={() => onDelete(node.id)}>Delete</button>
//           {/* {node.id !== "root" && (
//             <button onClick={() => onDelete(node.id)}>Delete</button>
//           )} */}
//         </div>
//         </div>
//       </div>

//       {/* Recursive Children */}
//       <div style={{display: 'flex'}}>
//       {node.children &&
//           node.children.map((child) => (
//             <TreeNode
//               key={child.id}
//               node={child}
//               onUpdate={onUpdate}
//               onDelete={onDelete}
//               treeHeight={treeHeight}
//             />
//           ))}
//       </div>
//     </div>
//   );
// };

const Test2 = () => {
  const [tree, setTree] = useState(initialTree);

  const updateNode = (id, updates, currentNode = tree) => {
    if (currentNode.id === id) {
      return { ...currentNode, ...updates };
    }

    return {
      ...currentNode,
      children: currentNode.children.map((child) =>
        updateNode(id, updates, child)
      ),
    };
  };

  // Recursive function to delete nodes
  const deleteNode = (id, currentNode = tree) => {
    if (currentNode.id === id) {
      return null; // Delete this node
    }

    return {
      ...currentNode,
      children: currentNode.children
        .map((child) => deleteNode(id, child))
        .filter((child) => child !== null),
    };
  };

  const handleUpdate = (id, updates) => {
    setTree((prevTree) => updateNode(id, updates, prevTree));
  };

  const handleDelete = (id) => {
    if (id === "root") {
      setTree(initialTree);
    } else {
      setTree((prevTree) => deleteNode(id, prevTree));
    }
  };

  const calculateHeight = (node) => {
    if (!node || !node.children || node.children.length === 0) {
      return 1;
    }
    const maxHeight = Math.max(...node.children.map(calculateHeight));
    return 1 + maxHeight;
  };

  const adjustToEven = (height) => {
    if (typeof height !== "number" || isNaN(height)) {
      return 0;
    }
    return height % 2 === 0 ? height : height + 1;
  };

  // const treeHeight = adjustToEven(calculateHeight(tree));
  const treeHeight = calculateHeight(tree);

  return (
    <div>
      <h1>Quiz Commerce</h1>
      <div  className="bcd"
      // style={{ width: `calc(${Math.pow(2, treeHeight - 1)} * 250px)` }}
      >
        <TreeNode
          node={tree}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          treeHeight={treeHeight}
        />
        <button onClick={() => console.log(tree)}>display Json</button>
      </div>
    </div>
  );
};

export default Test2;
