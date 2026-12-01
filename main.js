Math.abs = n => n < 0 ? -n : n;
Math.floor = n => n ^ 0;
Math.max = (n1, n2) => n1 < n2 ? n2 : n1;
Math.min = (n1, n2) => n1 < n2 ? n1 : n2;
Math.round = n => n ? n + (n < 0 ? -.5 : .5) ^ 0 : n;