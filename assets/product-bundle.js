// Function to update button text
function updateAddButtonText(button) {
    if (button.textContent !== '+ADD') { // prevent overwriting repeatedly
        button.textContent = '+ADD';
    }
}

// Update all existing buttons
document.querySelectorAll('.gbbProductAddButton').forEach(updateAddButtonText);

// Observe future additions to the DOM
const observer = new MutationObserver((mutationsList) => {
    mutationsList.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
            if (node.nodeType === 1) { // Element node
                if (node.matches('.gbbProductAddButton')) {
                    updateAddButtonText(node);
                }
                // Check inside the new node for any nested buttons
                node.querySelectorAll?.('.gbbProductAddButton').forEach(updateAddButtonText);
            }
        });
    });
});

// Start observing the whole body for dynamically added buttons
observer.observe(document.body, { childList: true, subtree: true });
