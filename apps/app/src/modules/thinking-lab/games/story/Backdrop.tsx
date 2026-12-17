// Paper scenery sits behind the learner's chosen character, event and drawing.
export function Backdrop({ place }: { place: string }) {
  const moon = place === "moon", night = moon || place === "night";
  return <svg className="sw-landscape" viewBox="0 0 560 315" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {night ? <>
      <rect width="560" height="315" fill="#282344" />
      {[24, 68, 127, 173, 219, 281, 330, 394, 442, 516].map(x =>
        <path key={x} transform={`translate(${x} ${12 + x * 7 % 103})`} fill="#ffe7ae" d="M0 -6L1 -1 5 0 1 1 0 6-1 1-5 0-1-1Z" />)}
      {moon ? <g>
        <circle cx="377" cy="74" r="44" fill="#70bccc" />
        <path fill="#6f9860" d="M340 50Q363 22 394 34L385 47 363 51 375 70 359 87 345 65ZM410 49Q435 86 392 115L399 88 387 72Z" />
      </g> : <path fill="#ffe4a2" d="M133 30A38 38 0 1 0 179 79Q123 88 133 30"/>}
    </> : <>
      <circle cx="116" cy="61" r="33" fill="#e8af49" />
      <path fill="#fff5db" opacity=".74" d="M210 56q7-20 29-13 18-38 46-6 29-6 36 19ZM409 84q7-23 32-16 19-39 48-4 30-2 32 20Z"/>
    </>}
    <path fill={moon ? "#77718f" : night ? "#534064" : "#8893a0"} d="M0 157L72 82 130 138 225 91 310 152 422 93 471 125 560 64V230H0Z"/>
    <path fill={moon ? "#aaa0b5" : night ? "#423652" : "#77966c"} d="M0 142Q108 121 247 172Q389 104 560 141V315H0Z"/>
    {place === "river" && <>
      <path fill="#54a1b1" d="M0 162Q141 188 311 157T560 169V247H0Z"/>
      <path stroke="#bde1d6" strokeWidth="4" strokeLinecap="round" d="M186 191h42m26 8h57m37-20h47m26 12h88m-87 17h33"/>
      {[18, 471, 528].map(x => <g key={x} transform={`translate(${x} 103)`}>
        <path stroke="#644634" strokeWidth="8" fill="none" d="M0 58L5 6M3 37l-28-34M4 29L28 5"/>
        <path fill="#345d49" d="M-57 2Q-60-13-32-13Q-23-32 9-22Q33-22 37-10Q66-9 54 6Q5 18-57 2Z"/>
      </g>)}
    </>}
    {place === "market" && [199, 386].map((x, i) => <g key={x} transform={`translate(${x} ${87 - i * 15})`}>
      <path stroke="#785038" strokeWidth="7" d="M8 36v104m127-104v104"/>
      <path fill="#a56e41" d="M0 91H144V141H0Z"/>
      {Array.from({ length: 6 }, (_, n) => <g key={n} transform={`translate(${24 * n} 0)`}>
        <path fill={n % 2 ? "#ffe7bb" : i ? "#47857a" : "#c65e45"} d="M0 0H24V38Q12 57 0 38Z"/>
        <circle cx="12" cy="85" r="11" fill={n % 2 ? "#e59c37" : "#ad4432"}/>
      </g>)}
    </g>)}
    {place === "school" && <g>
      <path fill="#c88158" d="M185 126H510V218H185Z"/>
      <path fill="#80506c" d="M159 127L205 85H491L535 127Z"/>
      {[212, 259, 400, 447].map(x => <rect key={x} x={x} y="146" width="30" height="35" fill="#435963" stroke="#ffe6b6" strokeWidth="5"/>)}
      <path fill="#623c62" stroke="#f2c78c" strokeWidth="9" d="M314 215V161a33 33 0 0 1 66 0V215"/>
    </g>}
    {place === "night" && [214, 331, 448].map(x => <g key={x} transform={`translate(${x} 127)`}>
      <path fill="#966353" d="M0 0H85V85H0Z"/><path fill="#d29d53" d="M-13 5L42-46 98 5Z"/>
      <path fill="#ffdc83" d="M12 23H33V44H12Z"/><path fill="#422f47" d="M47 29H70V82H47Z"/>
    </g>)}
    <path fill={moon ? "#bbb2bf" : night ? "#564362" : "#d5ad79"} d="M0 213Q144 188 315 227T560 207V315H0Z"/>
    <g fill="#342544" opacity=".22"><ellipse cx="145" cy="289" rx="92" ry="11"/><ellipse cx="397" cy="269" rx="42" ry="6"/><ellipse cx="522" cy="298" rx="15" ry="4"/></g>
  </svg>;
}
