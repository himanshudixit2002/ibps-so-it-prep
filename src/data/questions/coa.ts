import type { QTuple } from "@/lib/types";

const num = "number-systems-and-codes";
const gates = "logic-gates-and-boolean-algebra";
const circ = "combinational-and-sequential-circuits";
const memh = "memory-hierarchy-and-cache";
const cpu = "cpu-and-instruction-set";
const io = "i-o-and-interrupts";

export const coaQuestions: QTuple[] = [
  ["A CPU with a 32-bit address bus and byte-addressable memory can address at most:", ["32 MB", "4 GB", "4 TB", "2 GB"], 1, "2^32 locations of 1 byte each = 4 GB.", "e", memh, true],
  ["How many address lines are needed to address 64 KB of byte-addressable memory?", ["14", "16", "20", "64"], 1, "64 KB = 2^16 bytes, so 16 address lines.", "e", memh],
  ["What is the decimal value of binary 101101?", ["43", "45", "47", "53"], 1, "32 + 8 + 4 + 1 = 45.", "e", num],
  ["Hexadecimal 2F equals which decimal number?", ["32", "45", "47", "52"], 2, "2 x 16 + 15 = 47.", "e", num],
  ["What is the 2's complement of the 8-bit number 00010110?", ["11101001", "11101010", "00010111", "11101011"], 1, "Invert to get 11101001, then add 1 to get 11101010.", "m", num],
  ["Which code changes only one bit between consecutive values?", ["BCD", "ASCII", "Gray code", "Excess-3"], 2, "Gray code is used in rotary encoders because adjacent values differ by exactly one bit.", "e", num],
  ["Which gates are called universal gates?", ["AND and OR", "NAND and NOR", "XOR and XNOR", "NOT and AND"], 1, "Any Boolean function can be built using only NAND gates or only NOR gates.", "e", gates],
  ["By De Morgan's law, NOT(A AND B) equals:", ["NOT A AND NOT B", "NOT A OR NOT B", "A OR B", "A NOR B"], 1, "(AB)' = A' + B'. Similarly (A + B)' = A'B'.", "e", gates],
  ["The output of an XOR gate is 1 when:", ["Both inputs are 1", "Both inputs are 0", "Inputs are different", "Inputs are the same"], 2, "XOR is 1 for an odd number of 1 inputs, which for two inputs means they differ.", "e", gates],
  ["A half adder produces Sum and Carry using which gates?", ["OR and AND", "XOR and AND", "XOR and OR", "NAND and NOR"], 1, "Sum = A XOR B and Carry = A AND B.", "e", gates],
  ["A multiplexer with 8 data inputs needs how many select lines?", ["2", "3", "4", "8"], 1, "2^3 = 8, so three select lines choose one of eight inputs.", "e", circ],
  ["Which flip-flop toggles its output when its input is 1 on a clock edge?", ["D", "T", "SR", "Latch"], 1, "A T (toggle) flip-flop flips its state when T = 1 and holds when T = 0.", "e", circ],
  ["Arrange in order from fastest to slowest:", ["RAM, cache, registers, disk", "Registers, cache, RAM, disk", "Cache, registers, disk, RAM", "Disk, RAM, cache, registers"], 1, "Registers are fastest, then cache, main memory and secondary storage.", "e", memh],
  ["Which type of memory is volatile?", ["ROM", "Flash", "SRAM", "EEPROM"], 2, "SRAM and DRAM lose contents without power; ROM, flash and EEPROM keep data.", "e", memh],
  ["Cache memory is usually built from:", ["DRAM", "SRAM", "Flash", "Magnetic disk"], 1, "SRAM is faster (no refresh) but costlier, so it is used for caches; DRAM is used for main memory.", "m", memh],
  ["In direct-mapped cache, each memory block can be placed in:", ["Any cache line", "Exactly one cache line", "Any line within a set", "Two lines"], 1, "Direct mapping uses block number mod number of lines, so each block has one fixed place.", "m", memh],
  ["A cache has an access time of 10 ns and a hit ratio of 0.9. Main memory takes 100 ns. If a miss costs cache time plus memory time, the average access time is:", ["19 ns", "20 ns", "28 ns", "110 ns"], 1, "0.9 x 10 + 0.1 x (10 + 100) = 9 + 11 = 20 ns.", "h", memh],
  ["Which register holds the address of the next instruction to execute?", ["MAR", "IR", "Program counter", "Accumulator"], 2, "The PC holds the next instruction's address; the IR holds the current instruction.", "e", cpu],
  ["In immediate addressing, the operand is:", ["In a register", "Part of the instruction itself", "At the address given in the instruction", "At the address held in a register"], 1, "Immediate mode embeds the constant in the instruction, e.g. MOV A, #5.", "m", cpu],
  ["Which statement about RISC is correct?", ["Many complex, variable-length instructions", "Few simple fixed-length instructions suited to pipelining", "Microprogrammed control is required", "Memory operands in every instruction"], 1, "RISC uses a small set of simple, fixed-length instructions with load/store memory access, which pipelines well.", "m", cpu],
  ["DMA allows:", ["The CPU to run faster", "Devices to transfer data to memory without CPU involvement per byte", "Interrupts to be disabled", "Virtual memory"], 1, "A DMA controller moves blocks between I/O and memory and interrupts the CPU only when done.", "e", io],
];
