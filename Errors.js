/*
ReferenceError   -  trying to access a variable before initialization
                    trying to access a variable that is never defined in a code
TypeError       -   trying to perform datatype functions on different datatypes (Eg: string methods on a number)
URIError        -   expected when decoding URIs
RangeError      -   occurs when using a value that is out of its valid range
SyntaxError     -   occurs when there is a syntax error in the code typed (Syntax Error are not catchable)
EvalError       -   occurs when there is any problem in the eval() function
*/

// Silent errors - issues that do not throw exceptions or stop execution, but still cause logic bugs, unexpected behavior, or failures that are easy to miss.

/*try,catch,finally,throw

try - contains the code that may throw an error
catch - executes only when there is an error in the try block
finally - this block executes after try and catch whether an error occurred or not
throw - it is used to throw custom error messages

try {
  // Code that may cause an error
} catch (error) {
  // Code to handle the error
} finally {
  // Code that always runs, no matter what
}
*/

/* 
Error Object - it contains all the properties of the error
it has 2 properties name, message.
*/