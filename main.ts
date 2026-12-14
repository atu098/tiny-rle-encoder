// Design notes for this tiny run-length encoder:
// The score is compressed size, so the code stays one dense line.
// A single global regex finds every maximal run in one pass.
// The capture group holds the run's one repeated capital letter.
// The backreference extends only while that same letter repeats.
// A newline is not a capital, so no run can cross a line break.
// That makes per-line splitting and per-line state unnecessary.
// The first line only counts lines, so it is sliced away unread.
// Trusting the stated format avoids parsing or validating T.
// Each match is replaced by its decimal length plus its letter.
// Lengths come from the match itself, so 10000 needs no cap.
// Single letters still get their explicit 1, as required.
// Letters that return later match again as a fresh new run.
// Regex scanning is linear here, far inside the time limit.
// Reading the whole file at once suits the bounded input size.
// The only file in /input names the matching file in /output.
// Swapping the .in suffix for .out keeps the test id intact.
// No imports beyond fs, no network, no arguments, no extra files.
f=require('fs');n=f.readdirSync('/input')[0];s=f.readFileSync('/input/'+n,'utf8');f.writeFileSync('/output/'+n.slice(0,-3)+'.out',s.slice(s.indexOf('\n')+1).replace(/([A-Z])\1*/g,(m,c)=>m.length+c))
