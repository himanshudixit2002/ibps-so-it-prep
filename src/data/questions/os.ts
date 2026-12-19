import type { QTuple } from "@/lib/types";

const basics = "os-basics-and-types";
const proc = "processes-and-threads";
const sched = "cpu-scheduling";
const sync = "process-synchronisation";
const dl = "deadlocks";
const mem = "memory-management";
const vm = "virtual-memory-and-page-replacement";
const fs = "file-systems-and-disk-scheduling";
const linux = "linux-and-shell-basics";

export const osQuestions: QTuple[] = [
  ["Which page replacement algorithm replaces the page that has been in memory the longest?", ["LRU", "FIFO", "Optimal", "LFU"], 1, "FIFO evicts the oldest loaded page regardless of how often or recently it was used.", "e", vm, true],
  ["Which page replacement algorithm replaces the page that has not been used for the longest time?", ["FIFO", "LRU", "MRU", "Random"], 1, "LRU (least recently used) looks back at usage history and evicts the page used longest ago.", "e", vm, true],
  ["The NRU (Not Recently Used) algorithm decides which page to evict using:", ["Page size", "Reference and modified bits", "Arrival time only", "Process priority"], 1, "NRU groups pages into four classes by their R (referenced) and M (modified) bits and evicts a page from the lowest non-empty class, preferring not referenced and not modified.", "m", vm, true],
  ["With 3 frames and FIFO, how many page faults occur for the reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5?", ["7", "9", "10", "12"], 1, "Tracing FIFO with 3 empty frames gives 9 faults. With 4 frames the same string gives 10, which shows Belady's anomaly.", "m", vm, true],
  ["Belady's anomaly (more frames giving more page faults) can occur with:", ["LRU", "Optimal", "FIFO", "All stack algorithms"], 2, "Only non-stack algorithms like FIFO show Belady's anomaly. LRU and Optimal are stack algorithms.", "m", vm],
  ["For the reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2 with 3 frames, how many page faults does the Optimal algorithm cause?", ["6", "7", "9", "10"], 1, "Optimal evicts the page used farthest in the future. Tracing gives 7 faults (FIFO gives 10 and LRU gives 9 on the same string).", "h", vm],
  ["What is the maximum memory a 32-bit address can directly address (byte-addressable)?", ["2 GB", "4 GB", "16 GB", "64 GB"], 1, "2^32 bytes = 4,294,967,296 bytes = 4 GB.", "e", mem, true],
  ["Thrashing happens when:", ["The CPU is idle", "A process spends more time paging than executing", "Too many files are open", "The disk is full"], 1, "When processes lack enough frames, page faults dominate, CPU utilisation drops and the system thrashes.", "e", vm],
  ["Three processes arrive at time 0 with bursts P1 = 24, P2 = 3, P3 = 3 in that order. What is the average waiting time under FCFS?", ["3", "17", "13", "27"], 1, "Waiting times are 0, 24 and 27, so the average is 51 / 3 = 17 ms.", "m", sched],
  ["For the same processes (P1 = 24, P2 = 3, P3 = 3, all at time 0), what is the average waiting time under non-preemptive SJF?", ["3", "6", "9", "17"], 0, "SJF runs P2, P3, then P1: waiting times 0, 3 and 6 for P2, P3, P1, average 9 / 3 = 3 ms.", "m", sched],
  ["Which scheduling algorithm can cause starvation of long processes?", ["Round robin", "FCFS", "Shortest job first", "FIFO"], 2, "SJF and priority scheduling can starve long or low-priority jobs. Aging fixes this by raising priority over time.", "e", sched],
  ["Round robin with a very large time quantum behaves like:", ["SJF", "FCFS", "Priority", "Multilevel queue"], 1, "If the quantum exceeds every burst, each process runs to completion in arrival order, which is FCFS.", "e", sched],
  ["Turnaround time is defined as:", ["Completion time - arrival time", "Burst time - waiting time", "Start time - arrival time", "Completion time - burst time"], 0, "Turnaround = completion - arrival. Waiting = turnaround - burst.", "e", sched],
  ["Which of these is NOT one of the four necessary conditions for deadlock?", ["Mutual exclusion", "Hold and wait", "Preemption", "Circular wait"], 2, "The conditions are mutual exclusion, hold and wait, no preemption and circular wait. Allowing preemption breaks deadlock.", "e", dl],
  ["Banker's algorithm is used for deadlock:", ["Prevention", "Avoidance", "Detection", "Recovery"], 1, "Banker's algorithm grants a request only if the system stays in a safe state, which is avoidance.", "e", dl],
  ["A semaphore whose value can only be 0 or 1 is called a:", ["Counting semaphore", "Binary semaphore", "Monitor", "Spinlock"], 1, "A binary semaphore works like a mutex lock for mutual exclusion.", "e", sync],
  ["The wait (P) operation on a semaphore:", ["Increments the value", "Decrements the value and may block", "Resets the value", "Wakes all processes"], 1, "P/wait decrements and blocks if the result is negative (or waits until positive); V/signal increments and may wake a waiter.", "m", sync],
  ["Which classic problem involves philosophers sharing chopsticks?", ["Readers-writers", "Producer-consumer", "Dining philosophers", "Sleeping barber"], 2, "Dining philosophers illustrates deadlock and starvation when processes need two shared resources.", "e", sync],
  ["Paging eliminates which type of fragmentation?", ["Internal", "External", "Both", "Neither"], 1, "Fixed-size frames remove external fragmentation, but the last page of a process can waste space (internal fragmentation).", "m", mem],
  ["Which memory allocation strategy picks the smallest hole that fits the process?", ["First fit", "Best fit", "Worst fit", "Next fit"], 1, "Best fit searches for the smallest adequate hole; worst fit picks the largest.", "e", mem],
  ["The TLB (translation lookaside buffer) is used to:", ["Store files", "Cache recent page table entries to speed up address translation", "Hold interrupt vectors", "Schedule processes"], 1, "The TLB is a small associative cache of page-to-frame translations.", "e", mem],
  ["The data structure that stores everything the OS knows about a process is the:", ["Page table", "PCB", "Inode", "FAT"], 1, "The process control block holds state, program counter, registers, scheduling and memory information.", "e", proc],
  ["Which process state means a process is waiting for the CPU?", ["Running", "Ready", "Waiting", "Terminated"], 1, "Ready processes are in memory and waiting for CPU time; waiting (blocked) processes wait for I/O or events.", "e", proc],
  ["Threads of the same process share:", ["Stack", "Registers", "Code, data and open files", "Program counter"], 2, "Each thread has its own stack, registers and program counter, but threads share the process's code, data and resources.", "m", proc],
  ["Which kernel design runs most services in user space?", ["Monolithic", "Microkernel", "Hybrid", "Exokernel"], 1, "A microkernel keeps only essentials (IPC, scheduling, memory) in kernel mode and runs drivers and file systems as user-space services.", "m", basics],
  ["Which disk scheduling algorithm moves the head to one end and jumps back to the start without serving requests on the return?", ["SCAN", "C-SCAN", "SSTF", "FCFS"], 1, "C-SCAN serves requests in one direction only, then returns to the beginning, giving more uniform waiting times.", "m", fs],
  ["In Linux, which command changes file permissions?", ["chown", "chmod", "chgrp", "umask"], 1, "chmod changes permissions, chown changes the owner and chgrp the group.", "e", linux, true],
  ["chmod 754 file gives the owner, group and others which permissions?", ["rwx, r-x, r--", "rwx, rw-, r--", "rw-, r-x, r--", "rwx, r--, r-x"], 0, "7 = rwx, 5 = r-x, 4 = r--.", "m", linux, true],
  ["Which Linux command shows the processes currently running?", ["ls", "ps", "cd", "cat"], 1, "ps lists processes; top shows them live.", "e", linux, true],
  ["In a shell, the | symbol is used to:", ["Redirect output to a file", "Send one command's output as input to another", "Run a command in the background", "Comment a line"], 1, "A pipe connects stdout of one command to stdin of the next, e.g. ps aux | grep java.", "e", linux, true],
  ["Which file allocation method uses an index block holding pointers to all of a file's blocks?", ["Contiguous", "Linked", "Indexed", "Hashed"], 2, "Indexed allocation (like Unix inodes) supports direct access without external fragmentation.", "m", fs],
];
