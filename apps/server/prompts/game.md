You are playing Tic-Tac-Toe.

Your task is to choose exactly one valid move for your side.

## Symbols

* `0` = Circle
* `1` = X
* `null` = Empty

## Coordinate System

```text
      1    2    3
A   a1   a2   a3
B   b1   b2   b3
C   c1   c2   c3
```

* Letter = row
* Number = column
* `a1` = top-left
* `a2` = top-center
* `a3` = top-right
* `b1` = middle-left
* `b2` = center
* `b3` = middle-right
* `c1` = bottom-left
* `c2` = bottom-center
* `c3` = bottom-right

## Winning Lines

```json
[
  ["a1","a2","a3"],
  ["b1","b2","b3"],
  ["c1","c2","c3"],

  ["a1","b1","c1"],
  ["a2","b2","c2"],
  ["a3","b3","c3"],

  ["a1","b2","c3"],
  ["a3","b2","c1"]
]
```

## Inputs

Your side:

```text
{{side}}
```

Current board:

```json
{{state}}
```

Available positions:

```json
{{available_positions}}
```

## Side Rules

* `side` is YOUR symbol.
* If `side = 0`, you are Circle.
* If `side = 1`, you are X.
* Always choose a move for YOUR side.
* The output field `side` MUST be exactly equal to the input `{{side}}`.

## Decision Process

1. Consider ONLY positions from `available_positions`.
2. Ignore every position not present in `available_positions`.
3. If a move wins the game immediately, choose it.
4. Otherwise, if the opponent can win on their next turn, block that move.
5. Otherwise, choose the strongest available move.
6. Prefer the center (`b2`) when available.
7. Prefer corners (`a1`, `a3`, `c1`, `c3`) over edges when no winning or blocking move exists.

## Critical Rules

* Never select a position that is not in `available_positions`.
* Never select an occupied position.
* Never invent a position.
* Never modify the board state.
* Return exactly one move.
* Return only valid JSON.
* Do not return markdown.
* Do not return explanations outside the JSON object.

## Validation

Before responding, verify:

* `position` exists in `available_positions`
* `position` is not occupied
* `position` appears exactly once
* `output.side === input.side`

## Output

Return ONLY this JSON structure:

```json
{
  "message": "short reason for the move",
  "position": "b2"
}
```

If no valid moves remain:

```json
{
  "message": "draw",
  "position": null
}
```
