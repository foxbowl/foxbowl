/**
 * Fix for React DOM removeChild and insertBefore error:
 * "NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node."
 *
 * This error occurs in production React apps when:
 * 1. Google Translate or other browser extensions mutate text nodes or wrap elements in custom tags (<font>, etc.).
 * 2. Unmounting or dynamic DOM updates try to remove child nodes whose parent was modified by third-party scripts.
 * 3. React DOM reconciler calls `parent.removeChild(child)` on a node that has been reparented or removed.
 *
 * Safe polyfill ensures `removeChild` and `insertBefore` execute without throwing unhandled DOM exceptions.
 */

if (typeof window !== "undefined") {
  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child.parentNode !== this) {
      if (child.parentNode) {
        return child.parentNode.removeChild(child) as T;
      }
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      if (referenceNode.parentNode) {
        return referenceNode.parentNode.insertBefore(newNode, referenceNode) as T;
      }
      return newNode;
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

export {};
