import React, { useState } from "react";
import "../style/components/dashboard/personlisation/Quiz.scss";

// Initial tree structure
const initialTree = {
  id: "root",
  question: "",
  environmentURL: "",
  hideButton: true,
  disableQuestionButton: false,
  disableEnvButton: false,
  addEnvNode: false,
  children: [],
};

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
            question: "",
            environmentURL: "",
            children: [],
            hideButton: false,
            addEnvNode: false,
          },
          {
            id: `${node.id}-${node.children.length + 2}`,
            question: "",
            environmentURL: "",
            children: [],
            hideButton: false,
            addEnvNode: false,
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
            question: "",
            environmentURL: "",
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
      disableEnvButton: true,
      children: [
        ...node.children,
        {
          id: `${node.id}-${node.children.length + 1}`,
          question: "",
          environmentURL: "",
          disableQuestionButton: false,
          children: [],
          hideButton: true,
          addEnvNode: false,
        },
      ],
      hasAddedAnswer: true, // Set the flag
    });
  };

  const handleAddEnv = () => {
    onUpdate(node.id, {
      disableEnvButton: true,
      disableQuestionButton: true,
      children: [
        ...node.children,
        {
          id: `${node.id}-${node.children.length + 1}`,
          question: "",
          addEnvNode: true,
          disableQuestionButton: false,
          disableEnvButton: false,
          children: [],
          hideButton: true,
          environmentURL: "",
        },
      ],
    });
  };

  // Handle adding environment URL
  const handleAddEnvURL = () => {
    onUpdate(node.id, { environmentURL: envURL });
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      <div
        className="abc"
        style={{ width: "125px", margin: "10px", padding: "10px" }}
      >
        <div>
          {
            <>
              {node.addEnvNode ? (
                <span>
                  {node.environmentURL.length
                    ? node.environmentURL
                    : "Add Enviroment"}
                </span>
              ) : (
                <span onClick={() => setIsEditing(true)}>
                  {node.question.length > 0
                    ? node.question
                    : node.hideButton
                    ? "question"
                    : "answer"}
                </span>
              )}
            </>
          }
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
          )}

          {/* Add Environment URL */}

          {/* {node.id !== "root" && !node.hideButton && (
            <div>
              <input
                type="text"
                placeholder="Add Environment URL"
                value={envURL}
                onChange={(e) => setEnvURL(e.target.value)}
              />
              <button onClick={handleAddEnvURL}>Save URL</button>
            </div>
          )} */}

          {node.addEnvNode ? (
            <div>
              <input
                type="text"
                placeholder="Add Environment URL"
                value={envURL}
                onChange={(e) => setEnvURL(e.target.value)}
              />
              <button onClick={handleAddEnvURL}>Save URL</button>
            </div>
          ) : (
            <div className="node-action-button">
              {node.hideButton ? (
                <button onClick={handleAddChild}>Add Answer</button>
              ) : (
                <>
                  <button
                    onClick={handleAddQuestion}
                    disabled={node.disableQuestionButton}
                  >
                    Add Question
                  </button>
                  <button
                    onClick={handleAddEnv}
                    disabled={node.disableEnvButton}
                  >
                    Add Enviroment
                  </button>
                </>
              )}

              {!node.hideButton ? (
                parentHasMultipleChildren && (
                  <button onClick={() => onDelete(node.id)}>Delete</button>
                )
              ) : (
                <button onClick={() => onDelete(node.id)}>Delete</button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Recursive Children */}
      <div
        className={`${node.hideButton ? "child" : "child2"}`}
        style={{ display: "flex" }}
      >
        {node.children &&
          node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              onUpdate={onUpdate}
              onDelete={onDelete}
              treeHeight={treeHeight}
              parentHasMultipleChildren={node.children.length >= 3}
            />
          ))}
      </div>
    </div>
  );
};

const Test3 = () => {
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

  const deleteNode = (id, currentNode = tree, parentNode = null) => {
    if (currentNode.id === id) {
      if (parentNode) {
        parentNode.disableQuestionButton = false;
        parentNode.disableEnvButton = false;
      }
      return null;
    }

    return {
      ...currentNode,
      children: currentNode.children
        .map((child) => deleteNode(id, child, currentNode))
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

  const treeHeight = calculateHeight(tree);

  return (
    <div>
      <h1>Quiz Commerce</h1>
      <div className="bcd">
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

export default Test3;
