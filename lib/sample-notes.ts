export const SAMPLE_STUDY_NOTES = `Lecture 7: Operating Systems — CPU Scheduling & Deadlocks

1. CPU Scheduling Overview
CPU scheduling is the basis of multiprogrammed operating systems. By switching the CPU among processes, the operating system can make the computer more productive. A process execution consists of a cycle of CPU execution (CPU burst) and I/O wait (I/O burst).

Key Scheduling Criteria:
- CPU Utilization: Keep the CPU as busy as possible (typically 40% to 90% in real systems).
- Throughput: Number of processes completed per unit of time.
- Turnaround Time: Total time from submission of a process to its completion (waiting time + execution time + I/O time).
- Waiting Time: Total time a process spends waiting in the ready queue.
- Response Time: Time from submission of a request until the first response is produced (critical for interactive systems).

Common Scheduling Algorithms:
1. First-Come, First-Served (FCFS): Non-preemptive; processes are executed in arrival order. Simple to implement using a FIFO queue, but suffers from the Convoy Effect where short processes wait behind one long CPU-bound process.
2. Shortest-Job-First (SJF): Selects the process with the smallest next CPU burst. Provably optimal for minimizing average waiting time, but exact burst length cannot be known in advance and must be predicted using exponential averaging.
3. Round Robin (RR): Preemptive algorithm designed for time-sharing systems. Each process gets a small unit of CPU time called a time quantum (q), usually 10–100 milliseconds. Performance depends heavily on q: if q is too large, RR degrades to FCFS; if q is too small, context-switch overhead dominates.
4. Priority Scheduling: Each process is assigned a priority. Can cause Starvation (indefinite blocking) of low-priority processes, which is solved by Aging (gradually increasing priority of waiting processes).

2. Deadlocks in Concurrent Systems
A deadlock occurs when a set of blocked processes each holds a resource and waits to acquire a resource held by another process in the set.

Four Necessary Conditions for Deadlock (Coffman Conditions):
1. Mutual Exclusion: At least one resource must be held in a non-sharable mode.
2. Hold and Wait: A process is currently holding at least one resource and waiting to acquire additional resources held by other processes.
3. No Preemption: Resources cannot be forcibly taken from a process; they must be released voluntarily.
4. Circular Wait: A closed chain of processes exists, where each process waits for a resource held by the next process in the chain.

Deadlock Handling Strategies:
- Prevention: Ensure at least one of the four Coffman conditions cannot hold.
- Avoidance: Use advance information about resource requests (e.g., Banker's Algorithm) to keep the system in a Safe State.
- Detection & Recovery: Allow deadlocks to occur, detect cycles in the Resource Allocation Graph, and recover via process termination or resource preemption.`;
