---
title: Interactive Linux Book — v0.1.0 Skeleton Edition
date: 2026-11-29
version: 0.1.0
draft: false
published: true
---

# Interactive Linux Book — v0.1.0 Skeleton Edition

Deep, low-level Linux for beginner to intermediate readers. Epoll is the depth model.

## Parts and chapters

### Part 1 — Foundations
- 0. How Linux Actually Runs — kernel vs userspace, syscalls, mode switch, interrupts, timers
- 1. Processes & Threads — task_struct, fork / clone / execve, copy-on-write, lifecycle, threads — [Read the interactive tutorial](https://yasserzhang.github.io/the-other-shore/tutorials/processes-threads.html)
- 2. The Scheduler — per-CPU runqueue, vruntime, EEVDF, nice weights, preemption, load balancing, scheduling classes
- 3. Virtual Memory & Paging — page tables, TLB, page faults, demand paging, mmap, page cache, swap, OOM killer, NUMA — [Read the interactive tutorial](https://yasserzhang.github.io/the-other-shore/tutorials/virtual-memory-paging.html)

### Part 2 — Data and I/O
- 4. File Systems & Durability — VFS, inode / dentry, ext4, journaling, fsync, writeback — [Read the interactive tutorial](https://yasserzhang.github.io/the-other-shore/tutorials/file-systems-durability.html)
- 5. I/O Multiplexing & epoll — select / poll / epoll, eventpoll, rbtree, rdllist, ep_poll_callback, level vs edge-triggered — [IO Multiplexing tutorial](https://yasserzhang.github.io/the-other-shore/tutorials/io-multiplexing.html) · [epoll deep dive](https://yasserzhang.github.io/the-other-shore/tutorials/epoll.html)
- 6. Linux Networking Stack — sockets, sk_buff, TCP, backlog, NAPI, softirq, GRO/GSO

### Part 3 — Talking together
- 7. IPC & Signals — pipes, Unix sockets, shared memory, signals, handlers
- 8. Concurrency Primitives — mutex / futex, spinlocks, atomics, memory barriers, RCU

### Part 4 — Isolation and seeing inside
- 9. Namespaces, cgroups & Containers — 7 namespaces, cgroup v2, overlayfs
- 10. Observability & Performance — /proc, strace, perf, eBPF, PSI, load average

Scheduler is next for v0.2. Chapters 1, 3, 4 and 5 are published as interactive tutorials; chapters 0, 2, 6–10 are outlines only in v0.1.0.
