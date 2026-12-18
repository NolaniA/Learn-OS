# OS Academy — Computer Operating Systems: Zero to Hero

> **[Open the English interactive course](Learn.html)**
> Download the HTML file and open it in your browser. Each of the 36 chapters has three checked steps. Progress stays in this browser when local storage is available. The original course is documented below.

คอร์สภาษาไทย + ศัพท์เทคนิคอังกฤษ แบบ self-paced เน้น OS internals ไม่ใช่แค่การใช้คำสั่ง Linux/Windows

## Quick start (Windows / Linux / macOS)

ต้องการ Python 3.10+ สำหรับ server และ Python labs; Git สำหรับ clone. หน้าเว็บไม่มี dependencies และไม่ต้อง `pip install`.

1. แตก ZIP และเปิด terminal ในโฟลเดอร์ `os-zero-to-hero`.
2. Windows: `python start.py` (หรือ `py -3 start.py`); Linux/macOS: `python3 start.py`.
3. เปิด http://127.0.0.1:8765/ หาก browser ไม่เปิดเอง. กด Ctrl+C เพื่อหยุด.
4. ทำบทเรียนตามลำดับ: อ่าน Concepts → ทำ Lab ทีละ step → จด output → ตอบคำถามทีละข้อจนถูก → ผ่านบทเรียน.

ใช้ browser profile และ URL เดิมเพื่อเรียก progress เดิม. Progress เก็บผ่าน localStorage ใน browser ไม่ส่งออกอินเทอร์เน็ต. Export/Import เป็น JSON สำหรับ backup หรือย้ายเครื่อง; import จะถามก่อนแทนที่ progress. เปิด `index.html` โดยตรงได้ใน browser ที่รองรับ localStorage บน file URL แต่แนะนำ local server เพื่อให้ origin คงที่. ไม่ต้องสร้าง account.

## นำขึ้น GitHub และ clone

สร้าง repository เปล่าชื่อ `os-zero-to-hero` ใน GitHub ของคุณก่อน แล้วรันในโฟลเดอร์โปรเจกต์ (แทน YOUR_USERNAME ด้วยชื่อจริง):

```bash
git init
git add .
git commit -m "Initial OS Academy course"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/os-zero-to-hero.git
git push -u origin main
```

เมื่อมี repository แล้ว ให้ clone จากเครื่องอื่น:

```bash
git clone https://github.com/YOUR_USERNAME/os-zero-to-hero.git
cd os-zero-to-hero
python start.py
```

บน Linux/macOS ใช้ `python3` แทน `python` หากจำเป็น. GitHub URL ข้างบนเป็น placeholder ไม่ใช่ repo ที่เผยแพร่แล้ว. Progress ไม่ได้ sync ผ่าน Git; ใช้ Export/Import แยกต่างหาก.

## Syllabus

36 บท · 108 ขั้น Lab · 72 คำถาม · ประมาณ 182 ชั่วโมง (ไม่รวมเวลา setup และอ่านเสริม)

| Phase | Lessons | Content |
|---|---:|---|
| Foundation | 1–6 | OS, hardware, environment, C, boot, syscall |
| Process & concurrency | 7–14 | lifecycle, scheduling, threads, locks, deadlock, IPC |
| Memory | 15–19 | virtual memory, paging, COW, replacement, fragmentation |
| Storage & I/O | 20–24 | files, inode, disk, durability, drivers |
| OS internals | 25–30 | Linux, Windows, security, hypervisor, containers, sockets |
| Advanced & expert | 31–36 | troubleshooting, profiling, xv6, syscall, capstone |

## Lab setup & safety

- Python labs รันได้บน Windows/Linux/macOS เป็นหลัก; คำสั่ง Linux ให้รันบน Ubuntu VM หรือ WSL2 ตามข้อจำกัดของบทเรียน. WSL2 ไม่เหมือน full Linux VM ใน boot/hardware/kernel labs; บท xv6 ใช้ Ubuntu VM + QEMU.
- Windows-specific labs ใช้ Windows จริงหรือ Windows VM; ดาวน์โหลด Sysinternals จาก Microsoft เท่านั้น.
- Ubuntu guest: ติดตั้ง `sudo apt update` แล้ว `sudo apt install build-essential gdb strace git pciutils acl sysstat time` หากจำเป็น. ใช้สิทธิ์ admin เฉพาะติดตั้งเครื่องมือ. สร้าง `mkdir -p ~/os-practice` ใน guest ก่อน Lab ที่ใช้ path นี้. คำสั่งรันไฟล์ใน repo ให้ cd ไป root repo ก่อน. ถ้าไม่มี `python` alias ให้ใช้ `python3`.
- xv6 ใช้ RISC-V toolchain/QEMU ตาม MIT guide ของปีและ branch ที่เลือก. ไม่รวม binary หรือ source ของ third party; clone แยกและทำใน emulator เท่านั้น.
- ห้ามทดลอง destructive disk operation, เขียน bootloader หรือแก้ host kernel. ไม่ต้องเปิด port ให้ LAN. Labs บางข้อใช้ network เพื่อดาวน์โหลด tool/image เท่านั้น; socket lab ใช้ loopback.
- Python simulators เป็นแบบจำลองเพื่อสอนแนวคิด ไม่ใช่ benchmark ของ OS จริง. Lab step เป็น self-check และ Quiz เป็น multiple choice ที่ตรวจอัตโนมัติ; ยังไม่มีระบบ auto-grade terminal หรือ capstone. ผล 100% คือผ่านหลักสูตร ไม่รับรองความชำนาญระดับ expert จริง.

## Test

```bash
python -m unittest discover -s tests -v
python labs/os_lab.py --help
python labs/os_lab.py schedule --quantum 2
python labs/os_lab.py replace --frames 3
```

## References

- [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/) — virtualization, concurrency, persistence
- [MIT 6.1810](https://pdos.csail.mit.edu/6.1810/) — teaching OS, labs and toolchain instructions
- [MIT xv6 source](https://github.com/mit-pdos/xv6-riscv)
- [MIT xv6 guide (2026)](https://pdos.csail.mit.edu/6.S081/2026/xv6.html)
- [Linux kernel docs](https://docs.kernel.org/)
- [Windows Sysinternals](https://learn.microsoft.com/en-us/sysinternals/)
- [Docker documentation](https://docs.docker.com/)

## Repository layout

```
index.html          course UI
style.css           responsive design
app.js              step flow, quiz, progress export/import
curriculum.js       browser curriculum
curriculum.json     structured curriculum for extension
curriculum.txt      editable source content (pipe-separated; code spans can contain pipes)
start.py            local-only static server
labs/os_lab.py      15 runnable demonstrations and simulators
labs/hello.c        C starter
labs/memory.c       address-space lab
tests/test_labs.py  automated lab unit tests
build_curriculum.py regenerate browser and JSON curriculum
```

## Development

แก้ `curriculum.txt` แล้ว `python build_curriculum.py` เพื่อ regenerate ทั้ง JS และ JSON. ไม่ควรเปลี่ยนหมายเลขบทหรือคำตอบของบทเดิมโดยไม่มี migration สำหรับ progress เก่า. เพิ่ม tests เมื่อแก้ simulator. Repo นี้เป็น v1.0.0.
