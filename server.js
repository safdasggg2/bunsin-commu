const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

let users = {};
let state = {
  members: [],
  setlists: [],
  schedules: [],
  memos: []
};

// 회원가입
app.post('/signup', (req, res) => {
  const { id, pw, nick } = req.body;
  if (users[id]) return res.send({ ok: false });

  users[id] = { pw, nick };
  res.send({ ok: true });
});

// 로그인
app.post('/login', (req, res) => {
  const { id, pw } = req.body;
  if (!users[id] || users[id].pw !== pw) {
    return res.send({ ok: false });
  }
  res.send({ ok: true, user: users[id] });
});

// 상태 가져오기
app.get('/state', (req, res) => {
  res.send(state);
});

// 상태 저장
app.post('/state', (req, res) => {
  state = req.body;
  res.send({ ok: true });
});

app.listen(PORT, () => {
  console.log(`서버 실행됨 http://localhost:${PORT}`);
});