import './banner.css'
import livesImg from "../../assets/lives1.png";
import coffeeCupImg from "../../assets/coffeecup.png";
function Banner() {
  return (
       <>
      
      <img src={livesImg} alt="Leaves" className="lives" />

      <div className="cup-box">
        <div className="steam"></div>
        <div className="steam"></div>
        <div className="steam"></div>
        <div className="steam"></div>
        <img src={coffeeCupImg} alt="Coffee Cup" className="cup" />
      </div>

      <div className="content">
        <h2>من شغف البدايات في 2013.. إلى فنجانٍ يروي حكاية.</h2>
        <p>"في بن وسيم، القهوة ليست مجرد مشروب؛ إنها إرثٌ شامي عريق صُنع بمعايير القهوة المختصة.</p>
        <button>اطلب الآن</button>
      </div>
    </>
  )
}

export default Banner