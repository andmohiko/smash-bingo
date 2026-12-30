/**
 * 配列をシャッフルする
 * @param array - 対象の配列
 * @returns シャッフルされた配列
 */
export const shuffleArray = <T extends object>(array: Array<T>): Array<T> => {
  return [...array].sort(() => 0.5 - Math.random())
}

/**
 * 配列からランダムに指定数の要素を抽出する
 * @param array - 対象の配列
 * @param count - 抽出する要素の数
 * @returns ランダムに抽出された要素の配列
 */
export const getRandomElements = <T extends object>(
  array: Array<T>,
  count: number,
): Array<T> => {
  // 要素をランダムに並び替え
  const shuffled = shuffleArray(array)
  // 先頭からcount個の要素を抽出
  return shuffled.slice(0, count)
}

/**
 * ビンゴカードの1辺のマス数
 */
const bingoCardLineSize = 5

/**
 * ビンゴの成立を判定するライン（横5・縦5・斜め2）のインデックス一覧
 */
const bingoLines: Array<Array<number>> = [
  // 横のライン
  ...Array.from({ length: bingoCardLineSize }, (_, row) =>
    Array.from(
      { length: bingoCardLineSize },
      (_, col) => row * bingoCardLineSize + col,
    ),
  ),
  // 縦のライン
  ...Array.from({ length: bingoCardLineSize }, (_, col) =>
    Array.from(
      { length: bingoCardLineSize },
      (_, row) => row * bingoCardLineSize + col,
    ),
  ),
  // 左上から右下への斜めのライン
  Array.from(
    { length: bingoCardLineSize },
    (_, i) => i * bingoCardLineSize + i,
  ),
  // 右上から左下への斜めのライン
  Array.from(
    { length: bingoCardLineSize },
    (_, i) => i * bingoCardLineSize + (bingoCardLineSize - 1 - i),
  ),
]

/**
 * 揃ったビンゴのラインに含まれるマスのインデックスを取得する
 * @param cells - ビンゴカードの各マス（ファイターが配置されていないマスはnull）
 * @param isCompleted - マスが揃った状態とみなせるかどうかを判定する関数
 * @returns 揃ったラインに含まれるマスのインデックスの集合
 */
export const getCompletedLineCellIndexes = <T>(
  cells: Array<T | null>,
  isCompleted: (cell: T) => boolean,
): Set<number> => {
  const completedCellIndexes = new Set<number>()

  bingoLines.forEach((line) => {
    const isLineCompleted = line.every((index) => {
      const cell = cells[index]
      return cell !== null && cell !== undefined && isCompleted(cell)
    })
    if (isLineCompleted) {
      line.forEach((index) => completedCellIndexes.add(index))
    }
  })

  return completedCellIndexes
}
