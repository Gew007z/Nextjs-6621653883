export default function Home() {
  return (
    <div className="page">
      {/* ข้อ 4: แบ่งส่วนหัว / เนื้อหา / ท้าย ด้วย Semantic HTML */}
      <header className="header">
        <h1>เว็บแนะนำตัว</h1>
      </header>

      <main className="main">
        {/* ข้อ 5: display: flex จัดรูปไว้ฝั่งหนึ่ง ข้อความอีกฝั่ง */}
        <div className="profile-card">
          {/* ข้อ 1: รูปจาก public ด้วย <img /> (Self-closing tag) */}
          <div className="profile-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.jpg"
              alt="รูปโปรไฟล์"
              width="200"
              height="200"
            />
          </div>

          <div className="profile">
            {/* ข้อ 2: ชื่อ-นามสกุล และรหัสนิสิต */}
            <div className="profile-name">
              <p>ชื่อ-นามสกุล: อัครพล ไวเหาะ</p>
              <p>รหัสนิสิต: 6621653883</p>
            </div>

            {/* ข้อ 3: ประวัติย่อเป็นรายการ */}
            <ul className="profile-list">
              <li>สาขา: เทคโนโลยีสารสนเทศ (ภาคพิเศษ)</li>
              <li>ความสนใจ: การเขียนโปรแกรม, การพัฒนาเว็บไซต์, IT Support</li>
              <li>ทักษะ: HTML, CSS, Node.js, MySQL, Power BI, Windows, Network เบื้องต้น</li>
              <li>งานอดิเรก: เล่นเกม, ฟังเพลง, ดูหนัง</li>
              <li>เป้าหมาย: ทำงานสาย IT Support</li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div>มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน</div>
      </footer>
    </div>
  );
}
