
export const winningLines = [
  ["a1", "a2", "a3"],
  ["b1", "b2", "b3"],
  ["c1", "c2", "c3"],

  ["a1", "b1", "c1"],
  ["a2", "b2", "c2"],
  ["a3", "b3", "c3"],

  ["a1", "b2", "c3"],
  ["a3", "b2", "c1"],
]

export function getGameResult(state) {
  // Check winner
  for (const [a, b, c] of winningLines) {
    if (
      state[a] !== null &&
      state[a] === state[b] &&
      state[a] === state[c]
    ) {
      return {
        status: "win",
        winner: state[a], // "X" or "O"
      }
    }
  }

  // Check draw
  const isBoardFull = Object.values(state).every(cell => cell !== null)

  if (isBoardFull) {
    return {
      status: "draw",
      winner: null,
    }
  }

  // Game still running
  return {
    status: "playing",
    winner: null,
  }
}

export function isDraw(state) {
  return getGameResult(state).status === 'draw'
}

export function getStatus(state){
  return getGameResult(state).status
}