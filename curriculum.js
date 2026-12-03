const LESSONS = [
  {
    "id": 1,
    "level": "พื้นฐาน",
    "title": "OS คืออะไร",
    "hours": 2,
    "goal": "เข้าใจบทบาท OS ระหว่างโปรแกรมกับฮาร์ดแวร์",
    "theory": "OS จัดสรร CPU, RAM, storage และ I/O พร้อมแยกสิทธิ์ของโปรแกรม; kernel ทำงานด้วยสิทธิ์สูง ส่วน shell และ GUI เป็นโปรแกรม user space ไม่ใช่ kernel; API เป็นสัญญาที่โปรแกรมใช้ ส่วน system call คือช่องทางขอบริการ kernel",
    "tools": "Windows Task Manager, uname, Python",
    "steps": [
      "เปิด Task Manager (Windows) หรือรัน `uname -a` (Linux) แล้วจดชื่อ OS และสถาปัตยกรรม",
      "รัน `python labs/os_lab.py info` (บน Linux อาจใช้ python3) แล้วเทียบจำนวน logical CPUs กับหน้าจอระบบ",
      "อธิบายจากสิ่งที่เห็นว่า OS จัดการทรัพยากรใดบ้าง และ GUI ต่างจาก kernel อย่างไร"
    ],
    "quiz": [
      {
        "question": "Kernel ทำหน้าที่หลักอะไร?",
        "options": [
          "จัดสรรทรัพยากรและควบคุมการเข้าถึง",
          "วาด GUI เท่านั้น",
          "แปลทุกภาษาเป็น C",
          "แทน CPU"
        ],
        "answer": 0,
        "explanation": "Kernel เป็นแกนจัดการทรัพยากรและสิทธิ์"
      },
      {
        "question": "โปรแกรมทั่วไปขออ่านไฟล์จาก OS ผ่านอะไร?",
        "options": [
          "GPU",
          "System call ผ่าน API",
          "BIOS โดยตรง",
          "Cache line"
        ],
        "answer": 1,
        "explanation": "API อาจเรียก system call เพื่อขอบริการ kernel"
      }
    ]
  },
  {
    "id": 2,
    "level": "พื้นฐาน",
    "title": "CPU, RAM และ I/O",
    "hours": 3,
    "goal": "แยก CPU register, cache, RAM, storage และ interrupt",
    "theory": "CPU fetch/decode/execute คำสั่ง; cache ลด latency ของการเข้าถึงข้อมูล; RAM เป็นหน่วยความจำหลักที่ข้อมูลปกติไม่คงอยู่เมื่อดับไฟ; interrupt แจ้งเหตุการณ์ให้ CPU หยุดลำดับปกติชั่วคราว และ DMA ช่วยย้ายข้อมูลโดยไม่ต้องให้ CPU คัดลอกทุก byte",
    "tools": "Task Manager, lscpu, free",
    "steps": [
      "เปิด Performance ใน Task Manager หรือ `lscpu; free -h` บน Linux แล้วจด cores, RAM",
      "เปิดโปรแกรมสองตัว สังเกต CPU และ RAM ก่อน/หลัง โดยไม่รัน stress test",
      "วาดเส้นทางข้อมูลจาก disk ไป RAM และ CPU พร้อมอธิบาย interrupt กับ polling"
    ],
    "quiz": [
      {
        "question": "หน่วยใดมี latency ต่ำโดยทั่วไป?",
        "options": [
          "HDD",
          "RAM",
          "CPU register",
          "SSD"
        ],
        "answer": 2,
        "explanation": "Register อยู่ใน CPU และมักเข้าถึงได้เร็วที่สุดในตัวเลือก"
      },
      {
        "question": "DMA ช่วยอะไร?",
        "options": [
          "เปลี่ยน RAM เป็น disk",
          "ลบ interrupt ทั้งหมด",
          "เพิ่มจำนวน core",
          "ย้ายข้อมูลโดยลดงาน CPU ต่อ byte"
        ],
        "answer": 3,
        "explanation": "DMA ช่วยอุปกรณ์รับส่งข้อมูลกับหน่วยความจำ"
      }
    ]
  },
  {
    "id": 3,
    "level": "พื้นฐาน",
    "title": "Lab environment และ VM",
    "hours": 3,
    "goal": "เตรียม sandbox ที่ย้อนคืนได้",
    "theory": "VM จำลองหรือ virtualize เครื่องที่มี kernel ของตัวเอง; WSL2 ใช้ Linux kernel ใน managed VM แต่ไม่เหมือนเครื่อง Linux แบบเต็มในทุกด้าน; snapshot ช่วยย้อนสถานะ ไม่ใช่ backup ที่แยกสื่อ; งาน kernel และ filesystem ให้ใช้ VM หรือ emulator เท่านั้น",
    "tools": "VirtualBox/Hyper-V, WSL2, Ubuntu, Git",
    "steps": [
      "ติดตั้ง Python 3.10+ และ Git จากแหล่งทางการ ตรวจด้วย `python --version` และ `git --version`",
      "สร้าง Ubuntu VM หรือใช้ WSL2 สำหรับคำสั่ง Linux; ทำ snapshot หากใช้ VM และจด RAM/CPU ที่จัดสรร",
      "สร้างโฟลเดอร์ `os-practice` ใน home ของ guest และยืนยันว่าไม่ได้ทำ lab บน disk จริงของ host"
    ],
    "quiz": [
      {
        "question": "VM ต่างจาก container หลัก ๆ อย่างไร?",
        "options": [
          "VM ต้องไม่มี OS",
          "VM มี guest kernel ของตนเอง",
          "Container มี CPU จริงคนละตัว",
          "VM ไม่มี isolation"
        ],
        "answer": 1,
        "explanation": "VM ปกติรัน guest kernel แยกต่างหาก"
      },
      {
        "question": "ก่อนแก้ kernel ใน lab ควรทำอะไร?",
        "options": [
          "ปิด firewall เครื่องจริง",
          "ลบ backup",
          "ทำ snapshot และแยก guest",
          "แก้ host bootloader"
        ],
        "answer": 2,
        "explanation": "แยกสภาพแวดล้อมและย้อนคืนได้"
      }
    ]
  },
  {
    "id": 4,
    "level": "พื้นฐาน",
    "title": "Shell, CLI และ C เบื้องต้น",
    "hours": 4,
    "goal": "อ่านคำสั่ง shell และ compile โปรแกรม C",
    "theory": "Shell parse คำสั่งและเริ่ม process; stdout/stderr เป็น stream แยกกัน; pipe ส่ง stdout ไป stdin ของคำสั่งถัดไป; C ใช้ pointer และจัดการ memory โดยตรง จึงเป็นพื้นฐานสำคัญของ kernel",
    "tools": "Bash, GCC, GDB, PowerShell",
    "steps": [
      "ใน Ubuntu guest รัน `printf 'hello\\n' | wc -l` ควรได้ 1",
      "รัน `gcc -Wall -Wextra -g labs/hello.c -o /tmp/os-hello` จาก root repo ใน guest แล้วรัน `/tmp/os-hello`",
      "รัน `gdb /tmp/os-hello` แล้ว `break main`, `run`, `next`, `quit` จดว่าตัว debugger หยุดที่ใด"
    ],
    "quiz": [
      {
        "question": "Pipe ส่งอะไรตามปกติ?",
        "options": [
          "RAM ทั้งเครื่อง",
          "stdout ไป stdin",
          "CPU register ทั้งหมด",
          "stderr เท่านั้น"
        ],
        "answer": 1,
        "explanation": "Pipe เชื่อม stream ของ process"
      },
      {
        "question": "Pointer ใน C เก็บอะไร?",
        "options": [
          "ชื่อไฟล์เท่านั้น",
          "เวลาของ OS",
          "ที่อยู่หน่วยความจำหรือค่า null",
          "จำนวน thread เสมอ"
        ],
        "answer": 2,
        "explanation": "Pointer ใช้อ้างถึง object หรือเป็น null"
      }
    ]
  },
  {
    "id": 5,
    "level": "พื้นฐาน",
    "title": "Boot, BIOS/UEFI และ kernel",
    "hours": 3,
    "goal": "เข้าใจลำดับจากเปิดเครื่องถึง user space",
    "theory": "Firmware ทำ initialization และเลือก boot target; bootloader หรือ firmware โหลด kernel; kernel ตั้งค่า memory, drivers และ mount root filesystem; init เช่น systemd เริ่ม services; boot mode และ secure boot เป็นคนละแนวคิด",
    "tools": "UEFI, journalctl, systemd-analyze",
    "steps": [
      "ใน Ubuntu VM ที่ใช้ systemd รัน `systemd-analyze time`",
      "รัน `journalctl -b -n 30 --no-pager` อ่าน boot logs ที่สิทธิ์อนุญาต",
      "วาด boot chain firmware → loader → kernel → init → service ระบุว่า WSL อาจไม่มี boot chain แบบ VM เต็ม"
    ],
    "quiz": [
      {
        "question": "ใครเริ่ม user-space services บน Linux ที่ใช้ systemd?",
        "options": [
          "GPU",
          "init/systemd",
          "DNS",
          "UEFI โดยตรง"
        ],
        "answer": 1,
        "explanation": "systemd มักเป็น PID 1 และดูแล service"
      },
      {
        "question": "UEFI เป็นอะไร?",
        "options": [
          "ชนิดของ filesystem",
          "CPU scheduler",
          "Firmware interface",
          "โปรแกรม user shell"
        ],
        "answer": 2,
        "explanation": "UEFI เป็น interface ของ firmware"
      }
    ]
  },
  {
    "id": 6,
    "level": "พื้นฐาน",
    "title": "User mode, kernel mode และ syscall",
    "hours": 4,
    "goal": "เข้าใจ privilege boundary และการเปลี่ยนโหมด",
    "theory": "User mode จำกัด privileged instructions; syscall ทำให้ kernel รับคำขอผ่าน entry ที่ควบคุม; exception มักสัมพันธ์กับคำสั่งปัจจุบัน ส่วน hardware interrupt มักเกิดแบบ asynchronous; mode switch ไม่จำเป็นต้องเป็น context switch",
    "tools": "strace, C, /proc",
    "steps": [
      "ใน Ubuntu ติดตั้ง strace จาก package manager หากยังไม่มี แล้วรัน `strace -e trace=write /tmp/os-hello` (compile จากบท 4 หากยังไม่มี)",
      "สังเกต write syscall และ return value; ทดลอง `strace -e trace=openat cat /etc/os-release`",
      "อธิบายความต่างของ system call, interrupt และ context switch โดยยกเหตุการณ์จาก lab"
    ],
    "quiz": [
      {
        "question": "ทุก syscall ต้องเปลี่ยนไป process อื่นหรือไม่?",
        "options": [
          "ต้องเสมอ",
          "ไม่จำเป็น",
          "เฉพาะ Windows เท่านั้น",
          "ขึ้นกับขนาด disk"
        ],
        "answer": 1,
        "explanation": "Mode switch ไม่เท่ากับการสลับ process"
      },
      {
        "question": "เหตุผลที่ user mode ทำ privileged instruction ไม่ได้คืออะไร?",
        "options": [
          "เพิ่มขนาดไฟล์",
          "ลดจำนวน core",
          "ปกป้องระบบและขอบเขตสิทธิ์",
          "ทำให้ RAM คงอยู่"
        ],
        "answer": 2,
        "explanation": "CPU และ kernel บังคับขอบเขต privilege"
      }
    ]
  },
  {
    "id": 7,
    "level": "Process & concurrency",
    "title": "Process lifecycle และ PCB",
    "hours": 4,
    "goal": "เข้าใจ process states, PID, parent และ exit",
    "theory": "Process คือ execution context พร้อม address space และทรัพยากร; PCB เป็นแนวคิดของโครงสร้างข้อมูล kernel ที่เก็บสถานะ; ready, running และ blocked เป็นสถานะเชิงแนวคิด; zombie คือ child ที่ exit แล้วแต่ยังไม่ได้ถูก reap บน Unix",
    "tools": "ps, /proc, Task Manager",
    "steps": [
      "บน Linux รัน `sleep 30 & p=$!; ps -o pid,ppid,stat,comm -p \"$p\"`",
      "รัน `wait \"$p\"` หลังจาก sleep จบ แล้วตรวจ ps อีกครั้ง (ใช้ shell เดิม)",
      "เปรียบเทียบ PID และ PPID กับ process tree ใน Task Manager หรือ `ps -ef`"
    ],
    "quiz": [
      {
        "question": "Zombie process หมายถึงอะไร?",
        "options": [
          "กำลังรัน CPU ตลอด",
          "exit แล้วแต่ parent ยังไม่ reap",
          "process ที่ถูก swap เท่านั้น",
          "kernel thread ทุกตัว"
        ],
        "answer": 1,
        "explanation": "สถานะ exit ยังรอให้ parent เก็บผล"
      },
      {
        "question": "PID ใช้ทำอะไร?",
        "options": [
          "ระบุ process ภายในบริบทระบบ",
          "ระบุ sector",
          "ระบุ MAC address",
          "แทน file content"
        ],
        "answer": 0,
        "explanation": "PID เป็นตัวระบุ process และอาจถูกนำกลับมาใช้"
      }
    ]
  },
  {
    "id": 8,
    "level": "Process & concurrency",
    "title": "Process creation: fork, exec, wait",
    "hours": 4,
    "goal": "เข้าใจการสร้าง process และ exit status",
    "theory": "fork สร้าง child ที่มีภาพ address space เริ่มต้นคล้าย parent โดยมักใช้ copy-on-write; exec เปลี่ยน program image ของ process เดิม; wait เก็บสถานะ child; Windows มักใช้ CreateProcess ซึ่งเป็นคนละ interface",
    "tools": "C, subprocess, strace",
    "steps": [
      "รัน `python labs/os_lab.py process` ตรวจ parent PID, child PID และ exit code",
      "บน Linux รัน `strace -f -e trace=process python3 labs/os_lab.py process`",
      "อธิบายว่า fork กับ exec ต่างกันอย่างไร และ exit code ส่งกลับถึง parent อย่างไร"
    ],
    "quiz": [
      {
        "question": "exec ที่สำเร็จทำอะไร?",
        "options": [
          "สร้าง PID ใหม่เสมอ",
          "เปลี่ยน program image",
          "ปิด CPU",
          "คัดลอก disk"
        ],
        "answer": 1,
        "explanation": "exec เปลี่ยน image ใน process เดิม"
      },
      {
        "question": "wait มีประโยชน์อะไร?",
        "options": [
          "เพิ่ม RAM",
          "เปิด port",
          "เก็บสถานะ child ที่สิ้นสุด",
          "แก้ boot order"
        ],
        "answer": 2,
        "explanation": "wait ใช้รอหรือ reap child"
      }
    ]
  },
  {
    "id": 9,
    "level": "Process & concurrency",
    "title": "CPU scheduling",
    "hours": 5,
    "goal": "เปรียบเทียบ FCFS, SJF, RR และ starvation",
    "theory": "Scheduler เลือก runnable task; FCFS ใช้ลำดับมาถึง, SJF เลือกงานสั้นที่พร้อม, RR จำกัด quantum; turnaround=completion-arrival; waiting=turnaround-burst ในโมเดล CPU burst เดียว; priority อาจทำให้งานบางตัวอด CPU",
    "tools": "Python simulator, top, nice",
    "steps": [
      "รัน `python labs/os_lab.py schedule` จด waiting และ turnaround ของแต่ละ algorithm",
      "รัน `python labs/os_lab.py schedule --quantum 1` แล้ว `--quantum 4` เปรียบเทียบ timeline",
      "คำนวณเองสำหรับ A=5 B=3 C=1 มาถึงเวลา 0 ทั้งหมด: FCFS waiting 0,5,8 และ SJF waiting 0,1,4 ตามลำดับ C,B,A"
    ],
    "quiz": [
      {
        "question": "RR ใช้อะไรจัดรอบ?",
        "options": [
          "Time quantum",
          "Inode",
          "Page fault",
          "DNS TTL"
        ],
        "answer": 0,
        "explanation": "RR สลับงานตาม quantum"
      },
      {
        "question": "Starvation คืออะไร?",
        "options": [
          "ไฟล์ถูกลบ",
          "งานรอนานโดยไม่ได้ทรัพยากร",
          "CPU ไม่มี register",
          "RAM เป็น read-only"
        ],
        "answer": 1,
        "explanation": "การจัดลำดับที่ไม่เป็นธรรมอาจทำให้งานอดทรัพยากร"
      }
    ]
  },
  {
    "id": 10,
    "level": "Process & concurrency",
    "title": "Threads และ context switch",
    "hours": 4,
    "goal": "แยก process isolation กับ thread sharing",
    "theory": "Thread มี stack, register context และ execution state ของตัวเอง แต่แชร์ address space และไฟล์ที่เปิดใน process; context switch บันทึกและกู้ execution context; concurrency ไม่ได้แปลว่าขนานจริงเสมอ; overhead ขึ้นกับ cache และ scheduling",
    "tools": "Python threading, ps -L, Process Explorer",
    "steps": [
      "รัน `python labs/os_lab.py threads` ตรวจ PID และ native thread IDs",
      "บน Linux ดู `ps -L -p $$` และเทียบ PID/TID ของ shell",
      "อธิบายว่าทำไม thread แชร์ heap ได้ แต่ stack เป็นของแต่ละ thread และต้องระวัง data race"
    ],
    "quiz": [
      {
        "question": "Thread ใน process เดียวมักแชร์อะไร?",
        "options": [
          "Stack ทุก thread",
          "Register ทุกตัว",
          "Address space",
          "PID ของเครื่องอื่น"
        ],
        "answer": 2,
        "explanation": "Thread แชร์ virtual address space ของ process"
      },
      {
        "question": "Concurrency จำเป็นต้องใช้หลาย core หรือไม่?",
        "options": [
          "จำเป็นเสมอ",
          "ไม่จำเป็น",
          "เฉพาะ SSD",
          "เฉพาะ kernel mode"
        ],
        "answer": 1,
        "explanation": "หนึ่ง core สลับงานได้"
      }
    ]
  },
  {
    "id": 11,
    "level": "Process & concurrency",
    "title": "Race condition, mutex และ atomicity",
    "hours": 5,
    "goal": "ทำให้ shared state ถูกต้องภายใต้ concurrency",
    "theory": "Read-modify-write อาจถูก interleave และเกิด lost update; mutex ปกป้อง critical section; atomic operation ทำงานแบบ indivisible ตาม memory model; lock มากเกินไปเพิ่ม contention; GIL ไม่ได้ทำให้ compound operation ทุกอย่างปลอดภัย",
    "tools": "Python threading, lock",
    "steps": [
      "รัน `python labs/os_lab.py race` ดู unsafe และ locked counter",
      "อ่าน source ฟังก์ชัน race ใน `labs/os_lab.py` หา barrier ที่บังคับให้สอง thread อ่านค่าเดียวกัน",
      "อธิบายเหตุผลที่ unsafe=1 และ locked=2 แล้วแก้สำเนาให้เพิ่มครั้งละ 2 โดยยังป้องกัน race"
    ],
    "quiz": [
      {
        "question": "Lost update เกิดเมื่อใด?",
        "options": [
          "สองงานอ่านค่าเดิมแล้วเขียนทับกัน",
          "ไฟล์ถูก backup",
          "CPU idle",
          "ใช้ mutex ถูกต้อง"
        ],
        "answer": 0,
        "explanation": "การ interleave ของ read-modify-write ทำให้ข้อมูลหาย"
      },
      {
        "question": "Mutex ปกป้องอะไร?",
        "options": [
          "IP address",
          "Critical section",
          "Bootloader",
          "Screen resolution"
        ],
        "answer": 1,
        "explanation": "mutex จำกัดการเข้าถึง critical section พร้อมกัน"
      }
    ]
  },
  {
    "id": 12,
    "level": "Process & concurrency",
    "title": "Semaphore, condition variable, producer-consumer",
    "hours": 5,
    "goal": "ประสานงาน thread โดยไม่ busy wait",
    "theory": "Counting semaphore จำกัดจำนวนสิทธิ์เข้าถึง; condition variable ใช้รอ predicate ภายใต้ lock และตรวจซ้ำใน loop; bounded queue ใช้ backpressure เมื่อเต็ม; การส่งสัญญาณไม่แทนการตรวจเงื่อนไข",
    "tools": "Python queue, threading.Semaphore",
    "steps": [
      "รัน `python labs/os_lab.py queue` สังเกต producer และ consumer",
      "แก้สำเนาโค้ด Queue จาก maxsize=2 เป็น 1 และเพิ่มรายการงาน แล้วตรวจว่าผลยังครบ",
      "อธิบายกรณี producer เร็วกว่า consumer และเหตุผลที่ condition wait ควรอยู่ใน loop"
    ],
    "quiz": [
      {
        "question": "Counting semaphore ค่า 3 เริ่มต้นอนุญาตอะไร?",
        "options": [
          "3 permits",
          "3 kernels",
          "3 files เท่านั้น",
          "3 CPU เสมอ"
        ],
        "answer": 0,
        "explanation": "Semaphore นับสิทธิ์ที่ยังใช้ได้"
      },
      {
        "question": "ทำไม condition wait ต้องตรวจ predicate ซ้ำ?",
        "options": [
          "เพื่อเพิ่มขนาด disk",
          "อาจตื่นโดยเงื่อนไขยังไม่จริง",
          "เพื่อปิด thread",
          "เพราะไม่ใช้ lock"
        ],
        "answer": 1,
        "explanation": "การตื่นไม่ได้รับประกัน predicate"
      }
    ]
  },
  {
    "id": 13,
    "level": "Process & concurrency",
    "title": "Deadlock, livelock และ priority inversion",
    "hours": 5,
    "goal": "วิเคราะห์ resource wait และแนวทางป้องกัน",
    "theory": "Deadlock มีเงื่อนไข Coffman: mutual exclusion, hold-and-wait, no preemption, circular wait; lock ordering ลด circular wait; livelock ยังทำงานแต่ไม่คืบหน้า; priority inheritance ลด priority inversion ในระบบที่รองรับ",
    "tools": "Wait-for graph, Python simulator",
    "steps": [
      "รัน `python labs/os_lab.py deadlock` ตรวจ cycle A→B→A",
      "แก้สำเนา graph ให้ B ไม่มี outgoing edge แล้วตรวจผลว่าไม่มี cycle",
      "วาด lock ordering L1 ก่อน L2 สำหรับสอง thread และอธิบายว่า timeout อย่างเดียวไม่ได้รับประกันความถูกต้อง"
    ],
    "quiz": [
      {
        "question": "วิธีลด circular wait คืออะไร?",
        "options": [
          "เพิ่ม RAM",
          "กำหนดลำดับการ acquire lock",
          "ปิด stdout",
          "เพิ่มจำนวน lock โดยไม่กำหนดลำดับ"
        ],
        "answer": 1,
        "explanation": "Global lock ordering ป้องกันวงจรการรอ lock ตามลำดับ"
      },
      {
        "question": "Livelock ต่างจาก deadlock อย่างไร?",
        "options": [
          "ยังมีการเปลี่ยนสถานะแต่ไม่คืบหน้า",
          "มีแต่บน Windows",
          "เป็น file corruption",
          "เป็น cache miss"
        ],
        "answer": 0,
        "explanation": "Livelock มี activity แต่ไม่เกิด progress"
      }
    ]
  },
  {
    "id": 14,
    "level": "Process & concurrency",
    "title": "IPC: pipe, socket, shared memory",
    "hours": 5,
    "goal": "เลือกวิธีสื่อสารระหว่าง process",
    "theory": "Pipe เป็น byte stream; socket สื่อสาร local หรือ network; shared memory ลดการคัดลอกบางส่วนแต่ต้อง synchronize; message queue ให้ขอบเขต message ตาม API; ต้องออกแบบ framing, error และ ownership",
    "tools": "subprocess, socket, multiprocessing",
    "steps": [
      "รัน `python labs/os_lab.py ipc` ดูข้อความที่ child รับและส่งกลับ",
      "บน Linux รัน `printf 'one\\ntwo\\n' | wc -l` แล้วอธิบาย producer/consumer",
      "ออกแบบ IPC ระหว่าง service สองตัว โดยเลือก pipe หรือ socket หรือ shared memory และให้เหตุผลเรื่อง framing/สิทธิ์"
    ],
    "quiz": [
      {
        "question": "Shared memory ต้องระวังอะไรเป็นพิเศษ?",
        "options": [
          "ไม่มีข้อจำกัด",
          "Synchronization",
          "Boot order",
          "DNS caching"
        ],
        "answer": 1,
        "explanation": "Process ที่ใช้พื้นที่ร่วมต้องประสานการอ่านเขียน"
      },
      {
        "question": "TCP socket ให้ข้อมูลแบบใด?",
        "options": [
          "Message boundary เสมอ",
          "Byte stream",
          "Disk sectors",
          "CPU instructions"
        ],
        "answer": 1,
        "explanation": "TCP เป็น ordered byte stream ไม่เก็บขอบเขต message"
      }
    ]
  },
  {
    "id": 15,
    "level": "Memory management",
    "title": "Address space, stack, heap",
    "hours": 4,
    "goal": "แยก virtual address, stack, heap และ lifetime",
    "theory": "Virtual address space ทำให้ process มีมุมมอง memory ของตนเอง; stack ใช้ call frames และ local data ตาม implementation; heap ใช้ dynamic allocation; use-after-free และ out-of-bounds เป็น memory safety bugs; ASLR ทำให้ตำแหน่งเปลี่ยนได้",
    "tools": "C, GDB, /proc/maps",
    "steps": [
      "ใน Ubuntu รัน `gcc -g -Wall labs/memory.c -o /tmp/os-memory` แล้ว `/tmp/os-memory`",
      "รัน `cat /proc/$$/maps | head -n 12` อ่าน mapping และ permissions",
      "รันโปรแกรม C อีกครั้ง เทียบ address และอธิบายว่า address ที่แสดงไม่จำเป็นต้องเป็น physical address"
    ],
    "quiz": [
      {
        "question": "Heap เหมาะกับอะไร?",
        "options": [
          "Dynamic allocation",
          "Firmware settings เท่านั้น",
          "CPU time slice",
          "Network route"
        ],
        "answer": 0,
        "explanation": "Heap ใช้จัดสรรข้อมูลที่ lifetime ไม่ผูกกับ call frame โดยตรง"
      },
      {
        "question": "Virtual address เป็น physical address เสมอหรือไม่?",
        "options": [
          "ใช่",
          "ไม่ใช่",
          "เฉพาะ stack",
          "เฉพาะ SSD"
        ],
        "answer": 1,
        "explanation": "MMU แปลง virtual address ตาม mapping"
      }
    ]
  },
  {
    "id": 16,
    "level": "Memory management",
    "title": "Paging, page tables และ TLB",
    "hours": 5,
    "goal": "แปลง address และเข้าใจ translation caching",
    "theory": "Paging แบ่ง virtual memory เป็น pages และ physical memory เป็น frames; page table เก็บ mapping และ permission; TLB cache translation; page offset ไม่เปลี่ยนในการแปลงแบบ page ขนาดคงที่; TLB miss ไม่เท่ากับ page fault",
    "tools": "Python simulator, /proc",
    "steps": [
      "รัน `python labs/os_lab.py paging` ดู VPN, offset และ physical address",
      "คำนวณ virtual address 0x1234 กับ page size 4096 และ VPN 1→PFN 5 ควรได้ 0x5234",
      "ทดลอง `python labs/os_lab.py paging --address 0x9000` อธิบายกรณีไม่มี mapping"
    ],
    "quiz": [
      {
        "question": "TLB cache อะไร?",
        "options": [
          "ไฟล์ทั้งหมด",
          "Address translation",
          "TCP packets",
          "Process name"
        ],
        "answer": 1,
        "explanation": "TLB cache mapping จาก virtual ไป physical"
      },
      {
        "question": "Page offset สำหรับ 0x1234 ใน page 4 KiB คืออะไร?",
        "options": [
          "0x1000",
          "0x1234",
          "0x234",
          "0x5000"
        ],
        "answer": 2,
        "explanation": "12 บิตล่างเป็น offset"
      }
    ]
  },
  {
    "id": 17,
    "level": "Memory management",
    "title": "Page fault, demand paging, copy-on-write",
    "hours": 5,
    "goal": "เข้าใจการโหลด page ตามต้องการและ COW",
    "theory": "Page fault เกิดเมื่อการเข้าถึงไม่สามารถดำเนินการด้วย mapping ปัจจุบัน; kernel อาจ map demand-zero page, โหลดข้อมูล, ทำ COW หรือปฏิเสธ; major/minor fault ต่างที่ความต้องการ I/O ตามระบบ; COW เลื่อนการ copy จนมีการเขียน",
    "tools": "Python resource, /usr/bin/time, /proc",
    "steps": [
      "บน Linux รัน `/usr/bin/time -v python3 labs/os_lab.py memory` สังเกต minor/major faults",
      "อ่านผลจาก lab และเทียบก่อน/หลัง touch memory; ค่าอาจต่างตาม allocator",
      "วาด parent/child แชร์ frame แบบ read-only ก่อน write แล้วแยก frame เมื่อเกิด COW"
    ],
    "quiz": [
      {
        "question": "Page fault แปลว่าโปรแกรมต้อง crash เสมอหรือไม่?",
        "options": [
          "ใช่",
          "ไม่ใช่",
          "เฉพาะ RAM 8GB",
          "เฉพาะ Windows"
        ],
        "answer": 1,
        "explanation": "Kernel อาจจัดการ fault ได้ตาม mapping"
      },
      {
        "question": "COW เลื่อนการ copy ไปเมื่อใด?",
        "options": [
          "ตอน shutdown",
          "ตอนมีการเขียนที่ต้องแยก page",
          "ทุกครั้งที่ read",
          "ตอนเปิด terminal"
        ],
        "answer": 1,
        "explanation": "COW ลดการ copy ที่ไม่จำเป็น"
      }
    ]
  },
  {
    "id": 18,
    "level": "Memory management",
    "title": "Replacement: FIFO, LRU, working set",
    "hours": 5,
    "goal": "คำนวณ page faults และอธิบาย thrashing",
    "theory": "FIFO ไล่ page ที่เข้ามาก่อน; LRU ไล่ page ที่ไม่ได้ใช้มานานที่สุด; OPT เป็น benchmark ที่รู้อนาคต; working set คือ pages ที่ใช้งานในช่วงเวลา; thrashing เกิดเมื่อการสลับ page มากจนงานจริงคืบหน้าน้อย",
    "tools": "Python simulator, vmstat",
    "steps": [
      "รัน `python labs/os_lab.py replace --frames 3` จดจำนวน faults",
      "รันซ้ำ `--frames 4` เทียบ FIFO, LRU และ OPT โดยใช้ reference string เดิม",
      "คำนวณมือ reference 1,2,1,3 ที่มี 2 frames: FIFO/LRU ต่างกันที่ page ที่ถูกไล่ออก แม้ faults เท่ากัน"
    ],
    "quiz": [
      {
        "question": "OPT ต้องรู้อะไร?",
        "options": [
          "อนาคตของ page references",
          "MAC address",
          "จำนวน files",
          "ชื่อ kernel"
        ],
        "answer": 0,
        "explanation": "OPT เลือก page ที่จะใช้ไกลสุดในอนาคต"
      },
      {
        "question": "Thrashing มีลักษณะอะไร?",
        "options": [
          "I/O page สูงและ progress ต่ำ",
          "ไม่มี page fault เลย",
          "CPU ไม่มี cache",
          "DNS เร็วขึ้น"
        ],
        "answer": 0,
        "explanation": "Working set ไม่พอกับ memory ที่ใช้ได้อาจทำให้ thrash"
      }
    ]
  },
  {
    "id": 19,
    "level": "Memory management",
    "title": "Memory allocation, fragmentation, swap",
    "hours": 5,
    "goal": "วิเคราะห์ RAM pressure โดยไม่สับสนกับ cache",
    "theory": "Internal fragmentation คือพื้นที่เสียภายใน allocation; external fragmentation คือช่องว่างกระจัดกระจาย; buddy/slab เป็นแนวคิดจัดสรรใน kernel; swap รองรับ anonymous pages ในบางระบบ; free RAM ต่ำอย่างเดียวไม่พอชี้ปัญหาเพราะ cache reclaim ได้",
    "tools": "free, vmstat, RAMMap",
    "steps": [
      "บน Linux รัน `free -h; vmstat 1 3` จด available, swap in/out และ cache",
      "บน Windows เปิด Resource Monitor หรือ RAMMap จาก Microsoft แล้วแยก standby/cache กับ active memory",
      "จำลอง allocation ขนาด 13 bytes ลง block 16 bytes คำนวณ internal fragmentation=3 bytes"
    ],
    "quiz": [
      {
        "question": "Free RAM ต่ำหมายความว่าเครื่องมีปัญหาเสมอหรือไม่?",
        "options": [
          "ใช่",
          "ไม่เสมอ ต้องดู available และ pressure",
          "เฉพาะ SSD",
          "ขึ้นกับ DNS"
        ],
        "answer": 1,
        "explanation": "OS ใช้ RAM เป็น cache ได้"
      },
      {
        "question": "Internal fragmentation เกิดที่ใด?",
        "options": [
          "ภายใน block ที่จัดสรร",
          "ใน TCP header",
          "ใน CPU scheduler",
          "นอกทุก block เท่านั้น"
        ],
        "answer": 0,
        "explanation": "พื้นที่จัดสรรเกินคำขอคือ internal fragmentation"
      }
    ]
  },
  {
    "id": 20,
    "level": "Storage & I/O",
    "title": "Files, descriptors และ permissions",
    "hours": 4,
    "goal": "เข้าใจ file handle, offset และสิทธิ์",
    "theory": "File descriptor เป็นตัวเลขอ้างถึง open file description ใน Unix; offset และ flags อาจแชร์ผ่าน dup; pathname เป็นชื่อที่ resolve ไปยัง object; permission owner/group/other และ ACL ควบคุม access; Windows ใช้ handle และ security descriptor",
    "tools": "ls, stat, chmod, Python",
    "steps": [
      "รัน `python labs/os_lab.py files` ซึ่งสร้างไฟล์ชั่วคราวแล้วสาธิต offset",
      "ใน Linux guest รัน `touch ~/os-practice/perm.txt; chmod 600 ~/os-practice/perm.txt; ls -l ~/os-practice/perm.txt`",
      "อธิบาย mode 600 และความต่างระหว่างชื่อไฟล์กับ descriptor"
    ],
    "quiz": [
      {
        "question": "Permission 600 หมายถึงอะไร?",
        "options": [
          "ทุกคน rwx",
          "owner rw, คนอื่นไม่มีสิทธิ์",
          "owner execute เท่านั้น",
          "group rwx"
        ],
        "answer": 1,
        "explanation": "เลข 6 คือ read+write สำหรับ owner"
      },
      {
        "question": "dup descriptor มักแชร์อะไร?",
        "options": [
          "Open file offset",
          "ชื่อเครื่อง",
          "Physical CPU",
          "BIOS config"
        ],
        "answer": 0,
        "explanation": "dup อ้าง open file description เดียวกัน"
      }
    ]
  },
  {
    "id": 21,
    "level": "Storage & I/O",
    "title": "Filesystem: inode, directory, links",
    "hours": 5,
    "goal": "เข้าใจ metadata, hard link และ symbolic link",
    "theory": "Unix-like filesystem ใช้ inode หรือโครงสร้างเทียบเท่าเก็บ metadata และ mapping; directory map ชื่อไปยัง object; hard link เพิ่มชื่อให้ inode เดียว; symlink เก็บ path และอาจ dangling; unlink ชื่อไม่เท่ากับลบข้อมูลทันทีเมื่อยังเปิดอยู่",
    "tools": "ls -li, stat, ln",
    "steps": [
      "ใน Linux guest รัน `cd \"$(mktemp -d ~/os-practice/links.XXXXXX)\"; printf hello > original; ln original hardlink; ln -s original symlink; ls -li`",
      "รัน `stat original hardlink symlink` เทียบ inode และ link count",
      "รัน `rm original; cat hardlink; ls -l symlink` เฉพาะไฟล์ lab แล้วอธิบายผล"
    ],
    "quiz": [
      {
        "question": "Hard link ชี้ไปที่อะไร?",
        "options": [
          "inode เดียวกับชื่อเดิม",
          "URL ภายนอก",
          "CPU register",
          "ไฟล์ copy แยกเสมอ"
        ],
        "answer": 0,
        "explanation": "Hard link เป็นชื่ออีกชื่อของ object เดียวกัน"
      },
      {
        "question": "Symlink อาจ dangling เมื่อใด?",
        "options": [
          "target path ไม่มีแล้ว",
          "มี RAM มาก",
          "เปิด shell ใหม่",
          "ใช้ CPU หลาย core"
        ],
        "answer": 0,
        "explanation": "symlink resolve path ที่อาจไม่พบ"
      }
    ]
  },
  {
    "id": 22,
    "level": "Storage & I/O",
    "title": "Disk, SSD, block I/O และ scheduling",
    "hours": 5,
    "goal": "แยก logical block กับ device behavior",
    "theory": "HDD มี seek และ rotational latency; SSD ใช้ flash และ FTL ไม่มี mechanical seek; block layer ส่ง request ไป device; scheduling และ queue depth กระทบ throughput/latency; SSD write amplification เป็นผลของการจัดการ flash",
    "tools": "lsblk, iostat, Python disk simulator",
    "steps": [
      "บน Linux รัน `lsblk -o NAME,SIZE,TYPE,ROTA,MOUNTPOINTS` แบบอ่านอย่างเดียว",
      "รัน `python labs/os_lab.py disk` เปรียบเทียบ head movement แบบ FCFS/SSTF สำหรับ HDD model",
      "อธิบายว่าทำไม SSTF model ไม่ควรใช้ทำนาย latency ของ NVMe ตรง ๆ"
    ],
    "quiz": [
      {
        "question": "SSTF เลือก request ใด?",
        "options": [
          "ใกล้ตำแหน่ง head ที่สุดในโมเดล",
          "ใหญ่ที่สุด",
          "ใหม่ที่สุดเสมอ",
          "ชื่อสั้นสุด"
        ],
        "answer": 0,
        "explanation": "SSTF ลดระยะ seek ในโมเดล HDD"
      },
      {
        "question": "SSD มี mechanical seek หรือไม่?",
        "options": [
          "มีทุกครั้ง",
          "ไม่มี",
          "มีเฉพาะ read",
          "มีเฉพาะ boot"
        ],
        "answer": 1,
        "explanation": "SSD ใช้ flash ไม่ใช่หัวอ่านหมุน"
      }
    ]
  },
  {
    "id": 23,
    "level": "Storage & I/O",
    "title": "Journaling, consistency, fsync",
    "hours": 5,
    "goal": "ออกแบบการเขียนข้อมูลที่คำนึงถึง crash",
    "theory": "Write อาจจบที่ page cache ก่อน storage; fsync ขอให้ข้อมูลและ metadata ที่จำเป็นคงทนตามสัญญาของระบบ; rename แบบ atomic ไม่รับประกัน durability เอง; journaling ช่วย recovery consistency แต่ไม่แทน backup; directory fsync อาจจำเป็นหลัง rename บน POSIX",
    "tools": "Python, strace, filesystem",
    "steps": [
      "รัน `python labs/os_lab.py durable` ตรวจว่าบันทึก JSON ผ่าน temp file, fsync และ replace",
      "บน Linux รัน `strace -e trace=fsync,rename,renameat,renameat2 python3 labs/os_lab.py durable`",
      "ออกแบบ crash scenarios ก่อน/หลัง rename และอธิบายว่าทำไม lab นี้ไม่ได้ทดสอบไฟดับจริง"
    ],
    "quiz": [
      {
        "question": "write สำเร็จแปลว่าข้อมูลลงสื่อถาวรแล้วเสมอหรือไม่?",
        "options": [
          "ใช่",
          "ไม่เสมอ",
          "เฉพาะไฟล์ JSON",
          "เฉพาะ Windows"
        ],
        "answer": 1,
        "explanation": "ข้อมูลอาจอยู่ใน cache"
      },
      {
        "question": "Journaling แทน backup ได้หรือไม่?",
        "options": [
          "ได้เสมอ",
          "ไม่ได้",
          "ได้เมื่อ RAM เต็ม",
          "ได้เมื่อ SSD ใหม่"
        ],
        "answer": 1,
        "explanation": "Journal เน้น recovery consistency ไม่ใช่ backup"
      }
    ]
  },
  {
    "id": 24,
    "level": "Storage & I/O",
    "title": "Device drivers, interrupts และ asynchronous I/O",
    "hours": 5,
    "goal": "เข้าใจเส้นทาง I/O และ completion",
    "theory": "Driver เชื่อม kernel กับ hardware; interrupt แจ้ง completion หรือเหตุการณ์; polling ตรวจสถานะซ้ำและอาจเหมาะกับโหลดสูง; blocking รอผล ส่วน nonblocking คืนทันทีเมื่อยังทำไม่ได้; asynchronous completion แยก submission กับ completion",
    "tools": "/proc/interrupts, lspci, Python",
    "steps": [
      "ใน Ubuntu VM รัน `lspci` และ `head /proc/interrupts` หาก guest เปิดเผยข้อมูล",
      "รัน `python labs/os_lab.py ipc` และชี้จุดที่ parent รอ response",
      "วาด I/O path app→syscall→kernel→driver→device→completion; เปรียบเทียบ polling กับ interrupt"
    ],
    "quiz": [
      {
        "question": "Blocking I/O คืออะไร?",
        "options": [
          "caller อาจรอจนมีผล",
          "caller ต้อง busy spin",
          "ไม่มี kernel",
          "ใช้ได้เฉพาะ network"
        ],
        "answer": 0,
        "explanation": "Blocking operation อาจรอจนพร้อมหรือเสร็จ"
      },
      {
        "question": "Driver มีบทบาทอะไร?",
        "options": [
          "จัดการ interface กับอุปกรณ์",
          "เป็น database เท่านั้น",
          "เป็น shell alias",
          "แทนทุก app"
        ],
        "answer": 0,
        "explanation": "Driver สื่อสารกับ hardware ตาม abstraction ของระบบ"
      }
    ]
  },
  {
    "id": 25,
    "level": "OS internals",
    "title": "Linux kernel และ /proc, /sys",
    "hours": 5,
    "goal": "อ่านข้อมูล kernel ผ่าน virtual filesystem",
    "theory": "/proc เปิดเผย process และข้อมูล kernel; /sys แสดง kernel object และอุปกรณ์; kernel module ขยาย functionality; monolithic modular kernel ให้บริการหลายอย่างใน kernel space; ข้อมูลและ interface แตกต่างตาม kernel และ configuration",
    "tools": "/proc, /sys, lsmod, dmesg",
    "steps": [
      "บน Linux รัน `uname -r; head /proc/meminfo; cat /proc/loadavg`",
      "รัน `ls /sys/class; lsmod` และเลือก module หนึ่งตัวอ่าน `modinfo ชื่อโมดูล` หากมี",
      "อธิบายว่า /proc ไม่ใช่ไฟล์บน disk ปกติ และไม่เขียนค่า sysctl หรือโหลด module บน host"
    ],
    "quiz": [
      {
        "question": "/proc/meminfo มักเป็นอะไร?",
        "options": [
          "ข้อมูลที่ kernel เปิดเผยผ่าน virtual filesystem",
          "ไฟล์ BIOS ถาวร",
          "โปรแกรม C",
          "TCP socket"
        ],
        "answer": 0,
        "explanation": "procfs สร้างข้อมูลเมื่อมีการอ่าน"
      },
      {
        "question": "Kernel module ทำอะไร?",
        "options": [
          "เพิ่ม functionality ให้ kernel",
          "เปลี่ยน wallpaper เท่านั้น",
          "เพิ่ม RAM จริง",
          "แทน user process ทุกตัว"
        ],
        "answer": 0,
        "explanation": "module เพิ่มความสามารถภายใน kernel"
      }
    ]
  },
  {
    "id": 26,
    "level": "OS internals",
    "title": "Windows NT internals",
    "hours": 5,
    "goal": "เข้าใจ Windows process, thread, handle, service และ registry",
    "theory": "Windows NT แยก user/kernel mode; executive มี object, memory, I/O และ process managers; handles อ้าง objects; services ทำงานภายใต้ Service Control Manager; registry เป็น hierarchical configuration database ไม่ใช่ที่เก็บทุกไฟล์",
    "tools": "PowerShell, Process Explorer, Procmon, RAMMap",
    "steps": [
      "ใน PowerShell รัน `Get-Process | Select-Object -First 10 Name,Id,Handles,WorkingSet`",
      "รัน `Get-Service | Select-Object -First 10 Name,Status` และดู process tree ด้วย Process Explorer จาก Microsoft",
      "ใช้ Procmon filter ตาม process ของตัวเอง เช่น notepad แล้วเปิดไฟล์ lab อ่าน operation/result โดยไม่แก้ registry"
    ],
    "quiz": [
      {
        "question": "Windows handle อ้างถึงอะไร?",
        "options": [
          "Object ของระบบตามสิทธิ์",
          "IP address เสมอ",
          "RAM ทั้งหมด",
          "ชื่อ user เท่านั้น"
        ],
        "answer": 0,
        "explanation": "Handle เป็น reference ไปยัง object ที่มี access rights"
      },
      {
        "question": "ใครจัดการ Windows services?",
        "options": [
          "Service Control Manager",
          "UEFI เท่านั้น",
          "DNS client เท่านั้น",
          "GPU driver เสมอ"
        ],
        "answer": 0,
        "explanation": "SCM จัดการ lifecycle ของ services"
      }
    ]
  },
  {
    "id": 27,
    "level": "OS internals",
    "title": "OS security: privilege, ACL และ isolation",
    "hours": 5,
    "goal": "วิเคราะห์ least privilege และ access control",
    "theory": "Authentication ยืนยันตัวตน; authorization ตัดสินสิทธิ์; Linux DAC ใช้ owner/mode/ACL และ MAC เช่น SELinux/AppArmor เพิ่ม policy; Windows ใช้ access token และ DACL; sandbox จำกัดทรัพยากรและ capability; admin/root ไม่ควรใช้โดยไม่จำเป็น",
    "tools": "id, getfacl, icacls, whoami",
    "steps": [
      "บน Linux รัน `id; ls -ld ~/os-practice` หรือ Windows `whoami /all`",
      "บน Windows รัน `icacls .` หรือ Linux `getfacl ~/os-practice` (ติดตั้ง acl ใน guest หากไม่มี) อ่านสิทธิ์โดยไม่แก้ system files",
      "ออกแบบบัญชี service ที่อ่าน input เขียน output ได้แต่แก้ OS ไม่ได้ ระบุ boundary"
    ],
    "quiz": [
      {
        "question": "Least privilege คืออะไร?",
        "options": [
          "ให้สิทธิ์เท่าที่จำเป็น",
          "ให้ root ทุกงาน",
          "ปิด audit",
          "ให้ทุกคนใช้บัญชีเดียวกัน"
        ],
        "answer": 0,
        "explanation": "ลดสิทธิ์เพื่อจำกัดความเสียหาย"
      },
      {
        "question": "Authentication ต่างจาก authorization อย่างไร?",
        "options": [
          "เหมือนกันทุกกรณี",
          "ยืนยันตัวตน vs ตัดสินสิทธิ์",
          "อ่านไฟล์ vs เขียนไฟล์",
          "RAM vs disk"
        ],
        "answer": 1,
        "explanation": "ตัวตนและสิทธิ์เป็นคนละขั้นตอน"
      }
    ]
  },
  {
    "id": 28,
    "level": "OS internals",
    "title": "Virtualization และ hypervisor",
    "hours": 5,
    "goal": "แยก guest/host, VM exits และ virtual devices",
    "theory": "Hypervisor จัดสรร vCPU, guest memory และ virtual devices; hardware-assisted virtualization ลด overhead บางส่วน; VM exit ส่งการควบคุมกลับ hypervisor; nested page tables ช่วยแปลง guest physical address; type 1/type 2 เป็นการจัดประเภทเชิงสถาปัตยกรรม",
    "tools": "VirtualBox, Hyper-V, QEMU",
    "steps": [
      "ใน VM รัน `lscpu` ดู hypervisor vendor หากแสดง",
      "วัด CPU/RAM ของ guest และ host จากหน้าจอระบบ แล้วจดว่าการจัดสรรไม่ใช่การรับประกัน performance",
      "ปิด guest ตามปกติ ทำ snapshot แล้วอธิบายความต่างระหว่าง snapshot และ independent backup"
    ],
    "quiz": [
      {
        "question": "vCPU คืออะไร?",
        "options": [
          "หน่วยประมวลผลเสมือนที่ hypervisor จัดตาราง",
          "SSD เสมอ",
          "ไฟล์ log",
          "NIC จริงทุกครั้ง"
        ],
        "answer": 0,
        "explanation": "vCPU เป็น execution context ของ guest"
      },
      {
        "question": "Nested paging ช่วยอะไร?",
        "options": [
          "แปลง guest physical ไป host physical",
          "เพิ่มขนาดไฟล์",
          "แก้ DNS",
          "ลบ user account"
        ],
        "answer": 0,
        "explanation": "hardware ช่วย address translation หลายชั้น"
      }
    ]
  },
  {
    "id": 29,
    "level": "OS internals",
    "title": "Containers, namespaces และ cgroups",
    "hours": 5,
    "goal": "แยก isolation กับ resource limits",
    "theory": "Container Linux แชร์ host kernel (หรือ kernel ของ Linux VM บนบาง platform); namespaces แยกมุมมอง PID/network/mount; cgroups ควบคุมและวัด resource; image เป็น template ส่วน container เป็น runtime instance; container ไม่เท่ากับ VM security boundary",
    "tools": "Docker, /proc/self/cgroup",
    "steps": [
      "ติดตั้ง Docker ใน lab guest ตามคู่มือทางการ แล้วรัน `docker run --rm --memory=128m alpine sh -c 'echo hello; cat /proc/self/cgroup'`",
      "รัน `docker run --rm alpine ps` ดู PID ภายใน container เทียบ host `ps`",
      "อธิบายว่า memory limit และ PID namespace แก้ปัญหาคนละเรื่อง และไม่ใช้ privileged container"
    ],
    "quiz": [
      {
        "question": "cgroups ใช้ทำอะไร?",
        "options": [
          "จำกัดและติดตาม resource",
          "แปลภาษา C",
          "เลือก boot firmware",
          "สร้าง physical core"
        ],
        "answer": 0,
        "explanation": "cgroups จัดกลุ่มและควบคุม resource"
      },
      {
        "question": "Linux container ปกติใช้ kernel ของใคร?",
        "options": [
          "host ที่รัน container",
          "kernel แยกในทุก container",
          "browser",
          "disk controller"
        ],
        "answer": 0,
        "explanation": "container แชร์ kernel ของ Linux host หรือ VM ที่รันมัน"
      }
    ]
  },
  {
    "id": 30,
    "level": "OS internals",
    "title": "Network stack และ socket lifecycle",
    "hours": 5,
    "goal": "เชื่อม process, socket และ TCP state",
    "theory": "Socket เป็น abstraction ของ endpoint; kernel network stack จัดการ buffers, protocol state และ routing; TCP listen/accept แยก listening กับ connected socket; loopback ไม่ต้องส่งออก physical NIC; backlog ไม่เท่ากับจำนวน connection ทั้งหมด",
    "tools": "ss, netstat, Python sockets",
    "steps": [
      "รัน `python labs/os_lab.py socket` ดู loopback endpoint และข้อความตอบกลับ",
      "บน Linux รัน `ss -lnt` หรือ Windows `Get-NetTCPConnection -State Listen` ตรวจเฉพาะเครื่องตนเอง",
      "วาดเส้นทาง client→socket→TCP→loopback→server และอธิบาย listen, accept, close"
    ],
    "quiz": [
      {
        "question": "Loopback 127.0.0.1 หมายถึงอะไร?",
        "options": [
          "เครื่องตนเอง",
          "public DNS",
          "gateway ของทุกเครื่อง",
          "remote internet host"
        ],
        "answer": 0,
        "explanation": "loopback ส่งผ่าน local stack"
      },
      {
        "question": "accept ของ TCP server คืนอะไร?",
        "options": [
          "connected socket ใหม่",
          "BIOS handle",
          "physical NIC",
          "ไฟล์ kernel"
        ],
        "answer": 0,
        "explanation": "listening socket ยังรับ connection ใหม่ได้"
      }
    ]
  },
  {
    "id": 31,
    "level": "Advanced & expert",
    "title": "Observability และ system troubleshooting",
    "hours": 6,
    "goal": "สร้างสมมติฐานจาก metrics, logs และ traces",
    "theory": "CPU utilization ไม่เท่ากับ saturation; latency และ queue บอกคอขวด; Linux load average รวม runnable และบาง uninterruptible tasks; trace แสดงลำดับเหตุการณ์; เริ่มจาก baseline แล้วเปลี่ยนตัวแปรทีละตัว",
    "tools": "top, vmstat, iostat, journalctl, Event Viewer",
    "steps": [
      "บน Linux รัน `vmstat 1 5; top -b -n 1 | head -n 20` จด baseline",
      "รัน `python labs/os_lab.py memory` แล้วสังเกต memory และเวลาจาก lab โดยไม่สร้างโหลดเกินกำหนด",
      "เขียน incident report: symptom, scope, evidence, hypothesis, next test, remediation และ verification"
    ],
    "quiz": [
      {
        "question": "CPU utilization สูงพอระบุ root cause หรือไม่?",
        "options": [
          "พอเสมอ",
          "ไม่พอ ต้องดู workload และ evidence",
          "เฉพาะ Windows",
          "เมื่อ RAM มากเท่านั้น"
        ],
        "answer": 1,
        "explanation": "metric เดียวไม่พอระบุสาเหตุ"
      },
      {
        "question": "ควรเริ่ม troubleshooting ด้วยอะไร?",
        "options": [
          "เปลี่ยนทุก config",
          "baseline และขอบเขตปัญหา",
          "ลบ logs",
          "reinstall เสมอ"
        ],
        "answer": 1,
        "explanation": "ข้อมูลตั้งต้นช่วยแยก hypothesis"
      }
    ]
  },
  {
    "id": 32,
    "level": "Advanced & expert",
    "title": "Profiling, tracing และ performance",
    "hours": 6,
    "goal": "วัด bottleneck และแยก wall time, CPU time",
    "theory": "Wall time รวมเวลารอ; CPU time นับเวลาที่ใช้ CPU; sampling profiler ประมาณ hotspot; tracing บันทึก event และมี overhead; perf counters ช่วยวิเคราะห์ cache/branch แต่ต้องเข้าใจข้อจำกัด virtualized environment",
    "tools": "cProfile, perf, strace, Windows Performance Recorder",
    "steps": [
      "รัน `python -m cProfile -s cumulative labs/os_lab.py schedule` หา function ที่มีเวลาสะสม",
      "บน Linux ใช้ `time python3 labs/os_lab.py memory` เทียบ real/user/sys; หาก perf พร้อมให้ใช้ `perf stat python3 labs/os_lab.py schedule`",
      "อธิบาย sampling vs tracing และวางแผนทดสอบซ้ำอย่างน้อย 3 ครั้งโดยไม่เปลี่ยนหลายปัจจัย"
    ],
    "quiz": [
      {
        "question": "Wall time รวมเวลารอหรือไม่?",
        "options": [
          "รวม",
          "ไม่รวม",
          "เฉพาะ kernel",
          "เฉพาะ cache"
        ],
        "answer": 0,
        "explanation": "เวลาที่ผ่านจริงรวมทั้งช่วงรอ"
      },
      {
        "question": "Profiling มี overhead หรือไม่?",
        "options": [
          "ไม่มีเลย",
          "มีได้",
          "เฉพาะ BIOS",
          "เฉพาะ GPU"
        ],
        "answer": 1,
        "explanation": "เครื่องมือสังเกตอาจเปลี่ยน behavior ของ workload"
      }
    ]
  },
  {
    "id": 33,
    "level": "Advanced & expert",
    "title": "Kernel architecture และ source reading",
    "hours": 6,
    "goal": "อ่านเส้นทาง syscall ใน teaching kernel",
    "theory": "Monolithic kernel ให้บริการใน privileged space มาก; microkernel ย้ายบาง service ไป user space; modularity เป็นอีกแกนของการออกแบบ; xv6 เป็น teaching kernel RISC-V ที่เหมาะกับการอ่าน source; kernel code ต้องคำนึงถึง locking, memory และ error path",
    "tools": "Git, xv6, RISC-V, GCC, QEMU",
    "steps": [
      "อ่านคู่มือ MIT จาก References แล้ว clone `git clone https://github.com/mit-pdos/xv6-riscv.git` ใน Ubuntu VM",
      "เปิด `kernel/syscall.c`, `kernel/proc.c`, `kernel/trap.c` และค้น `syscall` ด้วย grep",
      "วาดเส้นทาง user syscall stub → trap handler → syscall dispatch → return โดยอ้างชื่อ function จาก source ที่ clone จริง"
    ],
    "quiz": [
      {
        "question": "xv6 ใช้เพื่ออะไร?",
        "options": [
          "สอน OS internals ผ่าน kernel ขนาดเล็ก",
          "แทน Windows production",
          "เป็น web browser",
          "เป็น disk benchmark อย่างเดียว"
        ],
        "answer": 0,
        "explanation": "xv6 ออกแบบเป็น teaching OS"
      },
      {
        "question": "Microkernel มักย้ายบางบริการไปที่ใด?",
        "options": [
          "user space",
          "CPU register เท่านั้น",
          "BIOS ทั้งหมด",
          "GPU memory"
        ],
        "answer": 0,
        "explanation": "การแยกบริการเป็นแนวคิดหลักของ microkernel"
      }
    ]
  },
  {
    "id": 34,
    "level": "Advanced & expert",
    "title": "Build, boot และ debug xv6",
    "hours": 8,
    "goal": "สร้างและ debug teaching OS ใน emulator",
    "theory": "Cross compiler สร้าง binary สำหรับ architecture เป้าหมาย; QEMU รันเครื่องเสมือน RISC-V; symbol ช่วย GDB map address กับ source; breakpoint ใช้ตรวจ control flow; ทำทุกอย่างใน guest/emulator ไม่แตะ kernel host",
    "tools": "QEMU, riscv64 toolchain, GDB, Make",
    "steps": [
      "ติดตั้ง toolchain ตาม MIT guide ใน References แล้วใน repo xv6 รัน `make qemu` (ใช้ Ctrl+A แล้ว X เพื่อออก QEMU)",
      "ที่ xv6 shell รัน `ls` และ `echo hello` แล้วจดผล; เปิด terminal แยกและรัน `make qemu-gdb`",
      "ใช้ GDB ตาม MIT guide ตั้ง breakpoint ที่ syscall หรือ scheduler แล้วจด backtrace และวิธี reproduce"
    ],
    "quiz": [
      {
        "question": "Cross compiler คืออะไร?",
        "options": [
          "compiler ที่สร้างโค้ดสำหรับ target architecture",
          "โปรแกรมลบ disk",
          "ตัวจัดการ DNS",
          "ตัวแก้ registry"
        ],
        "answer": 0,
        "explanation": "host และ target architecture อาจต่างกัน"
      },
      {
        "question": "GDB breakpoint ใช้ทำอะไร?",
        "options": [
          "หยุด execution ที่ตำแหน่งที่กำหนด",
          "เพิ่ม RAM",
          "เพิ่ม network bandwidth",
          "เปลี่ยน firmware"
        ],
        "answer": 0,
        "explanation": "breakpoint ช่วยตรวจ state ระหว่าง execution"
      }
    ]
  },
  {
    "id": 35,
    "level": "Advanced & expert",
    "title": "Kernel modification: syscall และ tests",
    "hours": 10,
    "goal": "เพิ่ม syscall ใน xv6 พร้อม test และ error handling",
    "theory": "Syscall ABI กำหนดหมายเลขและ convention; ต้องตรวจ user pointers และ arguments ก่อนใช้; user stub เชื่อม user program กับ kernel; เพิ่ม syscall ให้ครบ dispatch, declaration และ build; ทดสอบ success/error และ regression",
    "tools": "xv6, C, Git, GDB",
    "steps": [
      "สร้าง branch `git switch -c lab-syscall` ใน xv6 repo แล้วอ่าน MIT syscall lab ที่ตรงกับ source version",
      "เพิ่ม syscall แบบ read-only คืนค่าคงที่หรือ PID โดยเชื่อม syscall number, dispatch, user declaration และ stub ตาม source version",
      "เพิ่ม user test program ลง build, รัน test success และ `usertests` ที่ xv6 รองรับ จด diff และผลลัพธ์; ห้ามแก้ host kernel"
    ],
    "quiz": [
      {
        "question": "ทำไมต้อง validate user pointer?",
        "options": [
          "ป้องกัน invalid access และละเมิด boundary",
          "เพื่อเพิ่ม SSD",
          "เพื่อปิด scheduler",
          "ไม่จำเป็นใน kernel"
        ],
        "answer": 0,
        "explanation": "kernel ต้องไม่เชื่อ input จาก user space"
      },
      {
        "question": "เพิ่ม syscall ควรทดสอบอะไร?",
        "options": [
          "success/error และ regression",
          "เฉพาะหน้าตา GUI",
          "แค่ compile หนึ่งครั้ง",
          "เฉพาะ network"
        ],
        "answer": 0,
        "explanation": "ต้องตรวจ behavior และผลกระทบเดิม"
      }
    ]
  },
  {
    "id": 36,
    "level": "Advanced & expert",
    "title": "Capstone: OS engineering project",
    "hours": 12,
    "goal": "รวมความรู้และพิสูจน์ด้วย reproducible evidence",
    "theory": "Capstone ต้องมี design, implementation, tests และ evidence; เลือก scheduler simulator extension หรือ xv6 syscall/feature; เปรียบเทียบ correctness และ performance; แยกผล measured จากสมมติฐาน; ข้อจำกัดและ regression เป็นส่วนสำคัญของงานวิศวกรรม",
    "tools": "Git, Python, C, QEMU, GDB, unittest",
    "steps": [
      "เลือกเพิ่ม scheduler algorithm ที่มี arrivals/quantum หรือเพิ่ม feature แบบ read-only ใน xv6 แล้วเขียน design, invariants และ acceptance criteria",
      "สร้าง branch ใหม่ เขียน implementation และ tests อย่างน้อย 5 กรณี รวม edge/error cases; เก็บคำสั่งและผลทดสอบ",
      "เขียน README รายงาน architecture, ผลทดสอบ, benchmark 3 รอบ, limitations และวิธี reproduce; ให้เพื่อนหรือผู้รู้ review หากทำได้"
    ],
    "quiz": [
      {
        "question": "Capstone ที่น่าเชื่อถือต้องมีอะไร?",
        "options": [
          "ผลที่ reproduce ได้และ tests",
          "ภาพ screenshot อย่างเดียว",
          "คำอ้างว่าเร็วโดยไม่มีข้อมูล",
          "ไม่มี source code"
        ],
        "answer": 0,
        "explanation": "evidence และขั้นตอนทำซ้ำช่วยตรวจสอบได้"
      },
      {
        "question": "Benchmark ควรรายงานอะไร?",
        "options": [
          "environment, workload, metric และข้อจำกัด",
          "เฉพาะผลที่ดีที่สุด",
          "ชื่อผู้ใช้",
          "เฉพาะจำนวนไฟล์"
        ],
        "answer": 0,
        "explanation": "ข้อมูลบริบทช่วยให้ตีความผลได้"
      }
    ]
  }
];
