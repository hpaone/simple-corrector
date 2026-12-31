(() => {
  function isblank(s: string)
  {
    const blanks = ['\n', '\t', ' ']
    for (const c of s)
      for (const b of blanks)
	if (c != b) return false
    return true
  }

  const TOLERANCE = 0.7

    interface MatchInfo {
      match: string
      score: number
    }

    interface PossibleMatch {
      for: string
      info: MatchInfo[]
    }

    const input  = document.getElementById('input')  as HTMLTextAreaElement
    const master = document.getElementById('master') as HTMLTextAreaElement
    const output = document.getElementById('output') as HTMLTextAreaElement
    const button = document.getElementById('submit') as HTMLButtonElement
    if (!button)
    console.error('Failed to get submit button')
  else
    button.addEventListener('click', _ => {
      const inputLines = (input.value as string).split('\n')
      const masterLines = (master.value as string).split('\n')
      let pmatches: PossibleMatch[] = []
      for (const il of inputLines) {
	if (isblank(il)) continue
	let pm: PossibleMatch = { for: il.trim(), info: [] }
	for (const ml of masterLines) {
	  if (isblank(ml)) continue
	  let info: MatchInfo = { match: ml.trim(), score: 0 }
	  let i = 0
	  let j = 0
	  while (i < il.length)
	    if (pm.for[i++] == info.match[j++])
	      info.score++
	  pm.info.push(info)
	}
	pmatches.push(pm)
      }
      let outputLines: string[] = []
      for (const pm of pmatches) {
	const len = pm.for.length
	const filtered: MatchInfo[] = pm.info
	  .sort((a, b) => b.score - a.score)
	  .filter(info => info.score/len >= TOLERANCE)
	const match = filtered[0]?.match ?? `NO MATCH FOR '${pm.for}'`
	outputLines.push(match)
      }
      output.value = outputLines.join('\n')
    })
})()
