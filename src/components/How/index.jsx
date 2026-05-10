import "./how.css";

function How() {
  return (
    <>
      <div className="top">
        <p className="sub-heading">THIS IS HOW WE DO IT</p>
        <h2 className="heading">
          We're crafting emotional experiences aimed at improving
          <br />
          results
        </h2>
      </div>
      <section id="section-3">
        <div className="bottom">
          <div className="para-wrap">
            <p className="para">
              Dogstudio is a design & technology firm working globally from our
              offices based in Belgium and Chicago.
              <br />
              Our strong focus on producing high quality & emotional brandings,
              digital products and experiences became a signature.
            </p>
            <p className="para">
              We’re passionate about moving people and solving problems for the
              likes of Microsoft, The Museum of Science And Industry Of Chicago,
              The Kennedy Center of Washington, Dragone, Quanta Magazine, and
              many more.
            </p>
          </div>
          <div className="how-btn-wrap">
            <a href="#!" className="how-btn">
              Discover our values
              <div className="how-btn-gap"></div>
              <div className="line how-line"></div>
            </a>
          </div>
          <div className="line"></div>
        </div>
        <div className="footer">
          <div className="center">
            <img src="/logo.svg" alt="" className="footer-logo" />
            <div className="footer-row location-row">
              <div className="locations">
                <p>Chicago.</p>
                <p>Amsterdam.</p>
                <p>Paris.</p>
              </div>
              <div className="social-link">
                <a href="#!" className="link">
                  Fb
                </a>
                <p>/</p>
                <a href="#!" className="link">
                  Ins
                </a>
                <p>/</p>
                <a href="#!" className="link">
                  Dri
                </a>
                <p>/</p>
                <a href="#!" className="link">
                  Tw
                </a>
              </div>
            </div>
            <div className="separate"></div>
            <div className="footer-row">
              <div className="footer-wrap">
                <p className="footer-msg">We'd love to hear from you</p>
                <div className="line footer-line"></div>
                <a href="#!" className="mail">
                  biz@dogstudio.be
                </a>
              </div>
              <div className="footer-wrap">
                <p className="privacy">Privacy Policy</p>
                <div className="line footer-line gray"></div>
                <p className="language">
                  Language: <span>🇺🇸 English</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default How;
