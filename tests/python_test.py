import json, sys, unittest, io
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT));sys.path.insert(0,str(ROOT/'ml'))
from predict import predict
from coach import local_feedback, local_tutor
class FakeContext:
    def __enter__(self):return io.StringIO('{"response":"Review join semantics."}')
    def __exit__(self,*a):pass
class FakeOpener:
    def open(self,req,timeout):
        assert req.full_url=='http://127.0.0.1:11434/api/generate'
        body=json.loads(req.data);assert body['model']=='qwen2.5:1.5b' and body['stream'] is False
        return FakeContext()
class Test(unittest.TestCase):
    def test_parity(self):
        data=json.loads((ROOT/'ml/heldout-results.json').read_text())
        for f in data['predictions']:self.assertEqual([k for k,_ in predict(f['answer'])[:3]],f['top3'])
    def test_no_known_words(self):self.assertEqual(predict('zzxxqv'),[])
    def test_local_mock(self):self.assertEqual(local_feedback('SQL joins?','Left keeps rows','Inner matches',FakeOpener()),'Review join semantics.')
    def test_local_tutor_mock(self):self.assertEqual(local_tutor('Python lists','Explain','Hindi','Lists are mutable','https://docs.python.org/',FakeOpener()),'Review join semantics.')
if __name__=='__main__':unittest.main()
