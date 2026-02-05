let secretMessage = ['Learning', 'is', 'not', 'about', 'what', 'you', 'get', 'easily', 'the', 'first', 'time,', 'it', 'is', 'about', 'what', 'you', 'can', 'figure', 'out.', '-2015,', 'Chris', 'Pine,', 'Learn', 'JavaScript'];

secretMessage.splice(23, 1);

console.log(secretMessage.length);

secretMessage.splice(23, 0, "to", "programme");
secretMessage.splice(7, 1, "right");
secretMessage.splice(0, 1);
secretMessage.splice(0, 0, "Programming");
secretMessage.splice(6, 5, "know");

console.log(secretMessage.join());
