import type { QTuple } from "@/lib/types";

const oop = "oop-concepts";
const c = "c-programming";
const cpp = "c-essentials";
const java = "java-essentials";
const py = "python-essentials";
const para = "programming-paradigms-and-languages";

export const programmingQuestions: QTuple[] = [
  ["In Python, a function that uses the yield keyword to produce values one at a time is called a:", ["Decorator", "Generator", "Lambda", "Closure"], 1, "A function containing yield returns a generator object. It produces values lazily and resumes where it left off on each next() call.", "e", py, true],
  ["What is the main advantage of a Python generator over building a full list?", ["It sorts values automatically", "It uses less memory because values are produced lazily", "It runs on multiple cores", "It makes values immutable"], 1, "Generators keep only their current state, so they can walk huge or infinite sequences without storing them.", "e", py, true],
  ["In C++, what is the default access specifier for members of a class?", ["public", "private", "protected", "internal"], 1, "Class members are private by default. Struct members are public by default.", "e", cpp, true],
  ["In C++, the default access level for members of a struct is:", ["private", "protected", "public", "friend"], 2, "The only difference between class and struct in C++ is the default access: struct is public, class is private.", "m", cpp, true],
  ["In Java, a variable declared final:", ["Can be changed only in subclasses", "Cannot be reassigned once initialised", "Is automatically static", "Is stored on the stack only"], 1, "A final variable is assigned once. A final method cannot be overridden and a final class cannot be extended.", "e", java, true],
  ["Which statement about a final class in Java is correct?", ["It cannot have methods", "It cannot be instantiated", "It cannot be subclassed", "It must be abstract"], 2, "final on a class prevents inheritance; java.lang.String is a familiar example.", "e", java, true],
  ["Which OOP concept means binding data and the methods that work on it into one unit and hiding internal details?", ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"], 1, "Encapsulation bundles state and behaviour, typically using private fields with public methods.", "e", oop],
  ["Method overloading is an example of:", ["Run-time polymorphism", "Compile-time polymorphism", "Inheritance", "Encapsulation"], 1, "The compiler picks the overload from the argument list. Overriding resolved through virtual dispatch is run-time polymorphism.", "e", oop],
  ["Which relationship describes 'a car has an engine' where the engine cannot exist without the car?", ["Inheritance", "Aggregation", "Composition", "Dependency"], 2, "Composition is a strong has-a relationship with owned lifetime. Aggregation is a weaker has-a where parts can exist independently.", "m", oop],
  ["An abstract class differs from an interface (before Java 8) in that an abstract class:", ["Cannot have constructors", "Can have instance variables and concrete methods", "Supports multiple inheritance", "Cannot be extended"], 1, "Abstract classes can hold state and implemented methods; classic interfaces held only constants and abstract methods.", "m", oop],
  ["In C++, which keyword enables run-time polymorphism through a base-class pointer?", ["static", "virtual", "inline", "friend"], 1, "virtual functions are dispatched through the vtable, so the derived version runs through a base pointer.", "e", cpp],
  ["A class with at least one pure virtual function in C++ is:", ["A template class", "An abstract class", "A friend class", "A final class"], 1, "Declaring virtual void f() = 0; makes the class abstract, so it cannot be instantiated.", "m", cpp],
  ["Which C++ feature allows a non-member function to access private members?", ["virtual", "friend", "mutable", "explicit"], 1, "A friend function or class is granted access to private and protected members.", "e", cpp],
  ["What does the JVM execute?", ["Java source code", "Bytecode", "Machine code produced by javac", "Assembly"], 1, "javac compiles source to bytecode (.class files), which the JVM interprets or JIT-compiles.", "e", java],
  ["Which of these is a checked exception in Java?", ["NullPointerException", "ArithmeticException", "IOException", "ArrayIndexOutOfBoundsException"], 2, "Checked exceptions (like IOException) must be caught or declared. RuntimeException subclasses are unchecked.", "m", java],
  ["Strings in Java are immutable. What does this mean?", ["They cannot be printed", "Their contents cannot change after creation", "They cannot be passed to methods", "They are always stored on the stack"], 1, "Operations like concat return a new String; the original object never changes. StringBuilder is the mutable alternative.", "e", java],
  ["Which Java collection does NOT allow duplicate elements?", ["ArrayList", "LinkedList", "HashSet", "Vector"], 2, "Set implementations such as HashSet reject duplicates; lists keep them.", "e", java],
  ["Which keyword makes a Java method accessible by only one thread at a time on an object?", ["volatile", "synchronized", "transient", "static"], 1, "synchronized takes the object's monitor lock before entering the method.", "m", java],
  ["Which Python data type is immutable?", ["list", "dict", "set", "tuple"], 3, "Tuples (along with str, int and frozenset) cannot be changed after creation.", "e", py],
  ["What does [x * x for x in range(4)] produce in Python?", ["[1, 4, 9, 16]", "[0, 1, 4, 9]", "[0, 1, 2, 3]", "(0, 1, 4, 9)"], 1, "range(4) gives 0 to 3; squares are 0, 1, 4, 9, and the list comprehension returns a list.", "e", py],
  ["In Python, what is the output of print(type(lambda x: x))?", ["<class 'lambda'>", "<class 'function'>", "<class 'method'>", "<class 'object'>"], 1, "A lambda is just an anonymous function, so its type is function.", "m", py],
  ["Which C storage class keeps a local variable's value between function calls?", ["auto", "register", "static", "extern"], 2, "A static local variable is initialised once and retains its value across calls.", "e", c],
  ["What is the size of a union in C?", ["Sum of sizes of all members", "Size of the largest member (plus padding)", "Size of the first member", "Always 4 bytes"], 1, "All members of a union share the same memory, so it is as large as its largest member, rounded up for alignment.", "m", c],
  ["If int *p points to address 1000 and int is 4 bytes, what is the value of p + 2?", ["1002", "1004", "1008", "1016"], 2, "Pointer arithmetic scales by the element size: 1000 + 2 x 4 = 1008.", "m", c],
  ["In C, what does printf(\"%d\", 5 / 2); print?", ["2.5", "2", "3", "2.0"], 1, "Both operands are integers, so integer division truncates to 2.", "e", c],
  ["Which symbol begins a preprocessor directive in C?", ["$", "#", "@", "&"], 1, "Directives like #include and #define start with # and run before compilation.", "e", c],
  ["Which language is interpreted rather than compiled to native code by default?", ["C", "C++", "Python", "Go"], 2, "CPython compiles to bytecode and interprets it; C, C++ and Go compile to native machine code.", "e", para],
  ["Which paradigm treats computation as evaluating functions and avoids changing state?", ["Procedural", "Object-oriented", "Functional", "Logic"], 2, "Functional programming prefers pure functions and immutable data, as in Haskell or parts of Scala and JavaScript.", "e", para],
  ["Multiple inheritance of classes is NOT supported in:", ["C++", "Python", "Java", "All of these"], 2, "Java classes extend only one class but can implement many interfaces. C++ and Python allow multiple inheritance.", "m", oop],
];
