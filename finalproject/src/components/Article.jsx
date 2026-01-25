
export default function Article() {
  return (
    <>
      <div className="page">
        {/* Header */}
        <div className="header">
          <div className="header-text">
            <h1>Submit an Article</h1>
            <p>
              Share your insights about pets! Submit an article to be reviewed
              for publication by our admin team.
            </p>
          </div>

          <div className="header-image">
            <img
              src="https://i.pinimg.com/736x/96/75/74/967574cf74089714b4b13d8fb2513d8c.jpg"
              alt="pets"
            />
          </div>
        </div>

        {/* Content */}
        <div className="content">
          {/* Left */}
          <div className="left">
            <div className="card">
              <h3>Article Guidelines</h3>
              <ul>
                <li>Content should be about pets</li>
                <li>Share tips, advice or stories</li>
                <li>Keep it family-friendly</li>
                <li>300 – 2000 words</li>
                <li>Relevant image required</li>
              </ul>
              <p className="note">
                <strong>Note:</strong> All submissions require admin approval.
              </p>
            </div>

            <div className="card info">
              <h4>Admin Approval</h4>
              <p>
                Articles are reviewed by admin before publishing. You'll be
                notified once approved.
              </p>
            </div>
          </div>

          {/* Right */}
          <div className="right card">
            <h2>Submit Your Article</h2>
            <p className="sub">
              Please fill out the form below to submit your article. Our admin
              team will review it before it's posted.
            </p>

            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" />

            <label>Article Title</label>
            <input type="text" placeholder="Enter article title" />

            <label>Upload Image</label>
            <input type="file" />

            <label>Article Content</label>
            <textarea placeholder="Type your article here..." />

            <button>Submit for Review</button>
          </div>
        </div>

        {/* Steps */}
        <div className="steps">
          <div className="step active">1 <span>Submit your article</span></div>
          <div className="arrow">→</div>
          <div className="step">2 <span>Admin review</span></div>
          <div className="arrow">→</div>
          <div className="step">3 <span>Published on site</span></div>
        </div>
      </div>

      {/* CSS */}
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        body {
          margin: 0;
          background: #f5f7fb;
        }

        .page {
          max-width: 1200px;
          margin: auto;
          padding: 30px;
        }

        .header {
          background: #f9fafc;
          border-radius: 14px;
          padding: 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .header-text h1 {
          margin: 0 0 10px;
        }

        .header-text p {
          color: #666;
          max-width: 500px;
        }

        .header-image img {
          width: 220px;
        }

        .content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 25px;
        }

        .card {
          background: #fff;
          border-radius: 14px;
          padding: 25px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.05);
        }

        .left .card h3 {
          margin-bottom: 15px;
        }

        ul {
          padding-left: 18px;
        }

        ul li {
          margin-bottom: 8px;
          color: #444;
        }

        .note {
          margin-top: 12px;
          font-size: 14px;
          color: #555;
        }

        .info {
          margin-top: 20px;
        }

        .right h2 {
          margin-bottom: 5px;
        }

        .right .sub {
          color: #666;
          font-size: 14px;
          margin-bottom: 20px;
        }

        label {
          display: block;
          margin: 12px 0 6px;
          font-weight: 500;
        }

        input, textarea {
          width: 100%;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ddd;
        }

        textarea {
          min-height: 120px;
          resize: vertical;
        }

        button {
          margin-top: 20px;
          width: 100%;
          padding: 12px;
          background: linear-gradient(90deg,#2f80ed,#56ccf2);
          border: none;
          color: #fff;
          border-radius: 10px;
          font-size: 16px;
          cursor: pointer;
        }

        .steps {
          margin-top: 30px;
          background: #fff;
          border-radius: 14px;
          padding: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.05);
        }

        .step {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #999;
          font-weight: 500;
        }

        .step.active {
          color: #2f80ed;
        }

        .arrow {
          color: #bbb;
          font-size: 20px;
        }
      `}</style>
    </>
  );
}
