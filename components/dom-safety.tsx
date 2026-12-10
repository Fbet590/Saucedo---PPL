'use client'

// Browser translation, extensions and live design edits can detach DOM nodes that React still
// tracks. React then throws "removeChild ... not a child of this node" and the page crashes.
// Skipping operations on nodes that are no longer attached is the standard workaround
// (facebook/react#11538).
if (typeof window !== 'undefined' && typeof Node === 'function') {
  const guarded = window as unknown as { __domSafetyInstalled?: boolean }

  if (!guarded.__domSafetyInstalled) {
    guarded.__domSafetyInstalled = true

    const originalRemoveChild = Node.prototype.removeChild
    Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
      if (child.parentNode !== this) return child
      return originalRemoveChild.call(this, child) as T
    }

    const originalInsertBefore = Node.prototype.insertBefore
    Node.prototype.insertBefore = function <T extends Node>(
      this: Node,
      newNode: T,
      referenceNode: Node | null,
    ): T {
      if (referenceNode && referenceNode.parentNode !== this) return newNode
      return originalInsertBefore.call(this, newNode, referenceNode) as T
    }
  }
}

export function DomSafety() {
  return null
}
