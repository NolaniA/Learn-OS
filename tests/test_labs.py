import unittest
from labs.os_lab import scheduling, replacement, translate, has_cycle, disk_order, race

class Labs(unittest.TestCase):
    def test_fcfs(self): self.assertEqual(scheduling([('A',5),('B',3),('C',1)],'FCFS')[1]['C']['waiting'],8)
    def test_sjf(self): self.assertEqual(scheduling([('A',5),('B',3),('C',1)],'SJF')[1]['A']['waiting'],4)
    def test_rr(self): self.assertEqual(scheduling([('A',3),('B',2)],'RR',1)[0],[('A',0,1),('B',1,2),('A',2,3),('B',3,4),('A',4,5)])
    def test_invalid(self):
        with self.assertRaises(ValueError): scheduling([('A',1)],'RR',0)
    def test_paging(self): self.assertEqual(translate(0x1234,{1:5}),(1,0x234,0x5234)); self.assertIsNone(translate(0x9000,{1:5})[2])
    def test_replacement(self):
        self.assertEqual(replacement([1,2,1,3],2,'LRU')[1][-1][2],2)
        self.assertEqual(replacement([1,2,1,3],2,'FIFO')[1][-1][2],1)
        self.assertEqual(replacement([7,0,1,2,0,3,0,4,2,3,0,3,2],3,'OPT')[0],7)
    def test_cycle(self): self.assertTrue(has_cycle({'a':['b'],'b':['a']})); self.assertFalse(has_cycle({'a':['b']}))
    def test_disk(self): self.assertEqual(disk_order([98,183,37,122,14,124,65,67],53,'FCFS')[1],640)
    def test_race(self): self.assertEqual(race(),(1,2))
if __name__=='__main__':unittest.main()
