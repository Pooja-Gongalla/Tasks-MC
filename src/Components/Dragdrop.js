import React, { useState } from "react";
const Dragdrop = () => {
    const [dragIndex, setdragIndex] = useState(null);
    const [items, setItems] = useState(["Banana", "Orange", "Apple"]);
    function handleDragStart(index) {
        setdragIndex(index);
    }

    function handleDragOver(event) {
        event.preventDefault(); // Needed to allow drop
    }

    function handleDrop(index) {
        const copiedItems = [...items];
        const dragItem = copiedItems[dragIndex];
        copiedItems.splice(dragIndex, 1); // Remove dragged item
        copiedItems.splice(index, 0, dragItem); // Insert at new position
        setItems(copiedItems); // Update the list                                                        
    }

    return (
        <div>
            {items.map((item, index) => (
                <div
                    key={index}
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop(index)}
                    style={{
                        padding: "10px",
                        margin: "5px",
                        border: "1px solid gray",
                        backgroundColor: "#f2f2f2",
                        cursor: "move",
                    }}
                >
                    {item}
                </div>
            ))}
        </div>
    );
};
export default Dragdrop;






/*1. handleDragStart

const handleDragStart = (index) => {
  setDragItemIndex(index);
};
🧠 What it does:
This function runs when a drag operation starts on an item.

It stores the index of the item being dragged using setDragItemIndex.

📌 Why it's needed:
We need to remember which item is being dragged so that when we drop it, we know:

which item to remove from the original position

and where to insert it in the new position

🔹 2. handleDragOver

const handleDragOver = (event) => {
  event.preventDefault(); // Required to allow drop
};
🧠 What it does:
This function fires while you drag over a valid drop target (another item).

event.preventDefault() is required in HTML5 drag-and-drop to indicate that this element can accept a drop.

❗ Without this:
The onDrop event will not fire — it’s a browser behavior safeguard.

🔹 3. handleDrop

const handleDrop = (index) => {
  const copiedItems = [...items]; // Create a copy of the items list
  const draggedItem = copiedItems[dragItemIndex]; // Get the dragged item

  copiedItems.splice(dragItemIndex, 1); // Remove it from the old position
  copiedItems.splice(index, 0, draggedItem); // Insert at the new position

  setItems(copiedItems); // Update the state to show the new order
};
🧠 What it does:
This is called when an item is dropped on another item.

It does the actual reordering in the list.

🔍 Step-by-step:
const copiedItems = [...items];

Make a copy of the original array so we don't mutate state directly.

const draggedItem = copiedItems[dragItemIndex];

Get the actual item that was being dragged.

copiedItems.splice(dragItemIndex, 1);

Remove the dragged item from its original position.

copiedItems.splice(index, 0, draggedItem);

Insert the dragged item at the new position (where it was dropped).

setItems(copiedItems);

Update the state with the new order, which causes React to re-render the list.

🧩 Example Scenario
Imagine you have:


items = ["Apple", "Banana", "Orange"];
You drag "Orange" (index 2) → dragItemIndex = 2

You drop it on "Apple" (index 0)

In handleDrop(0):

Remove "Orange" at index 2

Insert "Orange" at index 0

Result:


items = ["Orange", "Apple", "Banana"];
*/

/*
  1 → remove 1 item at that index.
  0 → delete 0 items (we’re inserting, not removing).
*/


/*🔹 What does draggable do in React?
The draggable attribute is a native HTML5 attribute.
When you use it in a React component (or any HTML element), it tells the browser:

✅ “This element can be dragged using the mouse.”

✅ Example:
jsx
Copy
Edit
<div draggable>Drag me!</div>
Without draggable, even if you write onDragStart, the element won't actually be draggable.

🔧 Why it's needed in your Dragdrop component:
In your case:

jsx
Copy
Edit
<div
  draggable
  onDragStart={() => handleDragStart(index)}
  ...
>
  {item}
</div>
🔸 draggable: Makes the <div> draggable.

🔸 onDragStart: Starts the drag logic (saves the index).

🔸 onDrop: Defines where to drop the item.

🔸 onDragOver: Enables drop by preventing default behavior.

⚠️ What happens if you forget draggable?
The browser won’t let you drag the item.

None of the drag events (like onDragStart, onDrop) will work.

Your logic will not execute because drag never actually starts.

🧠 Fun fact: draggable is not a React feature
It's part of the HTML5 Drag and Drop API — React just lets you use it like normal HTML.

*/

/*const items = ["Banana", "Orange", "Apple"];

const copiedItems = [...items];
Will result in:

copiedItems = ["Banana", "Orange", "Apple"];
*/


0


/*Step-by-step explanation:

const copiedItems = [...items];

Makes a shallow copy of the current items array.

This is important because directly modifying state (items) in React is not allowed.

const dragItem = copiedItems[dragIndex];

dragIndex is the position of the item you are dragging (saved during onDragStart).

This line grabs the actual dragged item so we can move it.

copiedItems.splice(dragIndex, 1);

splice(start, deleteCount) removes elements from an array.

Here, it removes the dragged item from its original position.

Now the array is shorter by 1 element.

copiedItems.splice(index, 0, dragItem);

Again using splice, but this time:

index = where you dropped the item.

0 = don’t delete anything, just insert.

dragItem = the element we saved earlier.

This re-inserts the dragged item into its new position.

setItems(copiedItems);

Updates the state (items) with the new order.

React will re-render the UI, and the dragged item appears in its new place.
*/