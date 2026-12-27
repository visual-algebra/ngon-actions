# Group actions on n-gons

[Explore the app online](https://visual-algebra.github.io/ngon-actions/)

Open [index.html](index.html) directly in a browser. To share one offline file, use [Group actions on binary n-gons.html](dist/Group%20actions%20on%20binary%20n-gons.html). Both versions work without a server or internet access.

## Saving an animation

Use **Export** on the action graph after playing a permutation. The coset collapse window also offers **Export** for the full animation in either direction. Choose **MP4 video** for full HD playback or **Animated GIF** for a continuous loop. MP4 appears when the browser can encode H.264. The browser creates the file locally, including in the standalone edition.

## Start with the seven squares

Choose **Customize action** on the opening screen to select a cyclic or dihedral group and a turn for r. For dihedral groups, choose a reflection axis for f, including either diagonal of a square. If r acts by a half-turn or the identity, f may also act by a half-turn or the identity. The tile menu opens with **Both** subdivisions visible. Click a shape to start. The opening screen also includes two shortcuts under **Customize action** → **Try another action**. D₆ on triangles turns by 120° and D₈ on squares turns by 90°. Both use the usual vertical reflection. Use **Customize action** to explore other assignments.

Choose D₄ on the opening screen for the seven-square example. It uses three selected tiles. One is solid orange, one is a checkerboard, and one has two adjacent purple regions. Their orbits have sizes 1, 2 and 4.

- Hover over a group element to see the tiles it fixes. Click to play the permutation. **Cycles** shows all the cycles of a button, including singletons.
- Hover over a tile in the graph to see its stabilizer on the switchboard, in the table and, when open, in the subgroup lattice. Click to pin a highlight. Escape clears the pin.
- Choose **Display** to toggle subdivision lines, hide self-loops, hide the digits or label stabilizers. The labels can give generators at every tile or the isomorphism type once per orbit.
- Switch to the two reflections to redraw the graph using s = f and t = fr. **Custom** checks that the proposed generators generate all of G, even for a nonfaithful action.
- Choose a component’s size to focus on one orbit. The × beside its size removes all selections in that orbit. Choose **Undo** to restore them before changing the selection. The tables, kernel and action properties still describe all of S.
- Choose **Compare actions** to open a copy. Use the swap arrows on each orbit of the copy to compare the two subdivisions. Hover over f and compare the fixed tiles. The two seven-square examples have the same fixed point counts but different stabilizers. Linked switchboards work whenever the two groups match.

## Select orbits

Choose **Select orbits** to see every orbit in the current tile menu. Each row shows all the tiles in one orbit. Existing orbits are checked. Check or uncheck as many as you like, then choose **Update** once. **Cancel** discards the edits. Other shapes and subdivisions outside the current menu keep their selections.

## Build an example

Orange denotes 0 and purple denotes 1. A green halo marks a selected tile. Blue marks the other tiles in its orbit. A teal outer ring marks a hover highlight. Click a blue tile to select it explicitly. The app recomputes the closure when the action changes.

The two subdivisions assign a region to each vertex or each edge. On a square or rectangle these are the + and X subdivisions. The tile codes read clockwise starting at the top vertex for odd polygons and the vertex just left of the top for even polygons. Edge regions begin at the edge following that vertex.

The shape and subdivision controls only change the menu. Choose **Both** to browse both subdivisions. **All** and **None** apply to the current menu. **Also in S** lists tiles from other menus with their selection and closure highlights.

Use the two arrows next to an orbit size to swap just that orbit. Swapping twice restores the original selection. The arrows are disabled if the corresponding orbit already exists or if the same colorings would no longer form one complete orbit. Hover over the disabled arrows to see why and highlight an existing counterpart.

## How shape compatibility works

Choose the group first. One set of generator motions applies to the whole set. A shape is available only when every generator preserves its outline, even for a solid color. Changing the group restores its default motions. Changing a group or action keeps compatible selections and offers Undo if any were removed.

- The default r for Dₙ and Cₙ turns through 360°/n. For Dₙ, f reflects across the vertical axis. D₃ permits triangles and hexagons. D₄ permits squares and octagons.
- V₄ uses reflections across the vertical and horizontal axes. Rectangles and even-sided polygons admit both.
- To apply D₆ to triangles, use **Customize action** and assign r a 120° turn. For D₈ on squares, assign a 90° turn. A half-turn and vertical reflection allow a mixture of rectangles, squares, hexagons and octagons. The editor lists compatible shapes before you apply the change.

### Use identity for unavailable motions

Off by default. Every shape keeps its place. Teal marks shapes preserved by every assigned motion. Turn the option on to enable additional shapes in gray. Hover or focus to see which generator acts trivially. Choosing the gray square in the D₈ row gives a trivial r action on squares. The 90° shortcut instead assigns a quarter-turn to r. In the workspace, faded shapes lack a required symmetry. Turn the switch on to let an unavailable defining generator act as the identity on the affected shape. The current shape has a solid background. Products follow from the defining generators. If the group relations would fail, the shape stays disabled.

Try D₄ with a heptagon. The quarter-turn button does nothing on the heptagon while the reflection button still works. The orbit has size two unless the coloring is symmetric across the vertical axis. Any squares in the same set still rotate through 90°.

## Reading products

Use the header menu to change the side of the action or the notation. Write R(g) for the original right-action button. In the following table g denotes the same underlying element in G and the opposite group.

| Setting | Motion of g | Written product for pressing a then b |
| --- | --- | --- |
| Right action of G | R(g) | ab |
| Equivalent left action of G | R(g⁻¹) | ba |
| Left action of Gᵒᵖ | R(g) | ba in Gᵒᵖ |
| Right action of Gᵒᵖ | R(g⁻¹) | ab in Gᵒᵖ |

The product written ab in Gᵒᵖ means ba in G. This matters when comparing labels such as rf. The motion editor always assigns the base right action, and its preview uses the selected convention.

## G-set poset

Choose **Show G-set poset** under Action details to compare subgroup conjugacy classes and transitive actions on cosets. Each row has a fixed subgroup order and index. The index is the orbit size. Hover over a tile or node to see the correspondence and the orbit automorphism group N_G(H)/H. Teal marks the stabilizer and blue marks the normalizer. A dashed blue border around teal indicates equality. The lower-left × badge counts conjugate subgroups and is omitted for singleton classes. The upper-right × badge counts orbit copies in the current action. Switch between generator labels, isomorphism types and cycle graphs.

Teal marks types already present. Blue means a tile in the current menu realizes the type. Gold points to another shape or subdivision. Click a node to add an orbit or remove one copy. Click a line in either diagram to watch the cosets merge. Each color marks a fiber. Pause, scrub or reverse the animation to follow the generator arrows. With Animate off, press Play to start. The demonstration leaves your selection unchanged. Gray indicates there is no example among the allowed tiles. Where possible, the app constructs a larger polygon with the same generator motions and verifies its stabilizer. These larger examples are previews.

Try the seven squares. The orbit with stabilizer ⟨r⟩ is missing from binary squares, but alternating vertex colors on an octagon give exactly that stabilizer. Compare the corresponding example for D₆ on a 12-gon.

## Tables and lattice

In the fixed point table, rows give fixators and columns give stabilizers. A full row identifies an element of Ker(φ). A full column identifies a tile in Fix(φ). The order table gives the length of the cycle of the row button through the column tile. Its entries equal to 1 correspond to the checkmarks. Both tables count these positions in their margins. The orbit counting theorem gives the number of orbits as the average row count.

Turn on **Subgroup conjugacy classes** in the lattice to draw a dashed outline around each class. Hover over a subgroup to see the size of its class or whether it is normal. Try moving between tiles in one orbit and watch where their stabilizers appear.

Open the subgroup lattice and hover over Ker(φ) to see all stabilizers in teal and their intersection in blue. The Index and Order columns give the values for each level. Hover over a subgroup to see its isomorphism type and find the tiles it fixes, or choose **Exact stabilizers only**.

## Symmetries of the G-set

Hover over **Symmetries** in Action details to see the definition, or click for the calculation. Hover over an orbit size in the graph to see its automorphism group.

The symmetries of a G-set are the permutations that commute with every group button. On a transitive G-set with point stabilizer H, the automorphism group is isomorphic to N_G(H)/H. For several orbits, symmetries can also exchange isomorphic orbits. The seven-square example has automorphism group C₂ × C₂ of order four.

## Development

- `algebra.js` implements the groups, allowed assignments, rigid motions, subgroups and action data.
- `draw.js` renders SVG tiles, action graphs and lattices.
- `app.js` connects the views and controls.
- `node portable.cjs` rebuilds the standalone file. The bundled KaTeX fonts include their [license](fonts/LICENSE).
- `node --test test/algebra.test.cjs` checks the algebra without browser dependencies.
- `node test/browser.cjs` tests the source and standalone versions using Playwright and Chrome. Run the portable build first.
- `node test/preview.cjs` saves local screenshots in the temporary directory on macOS.

