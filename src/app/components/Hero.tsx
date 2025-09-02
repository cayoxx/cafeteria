import './Hero.css';
export default function Hero() {
    return (
        <section className='hero-section'>
            <div className='hero-text'>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400&family=Nunito:wght@300;400&display=swap" rel="stylesheet"></link>
                <h1 className="hero-title">BEM-VINDOS à</h1>
                <h2 className="hero-subtitle">Quintiliano's Café</h2>
                <h2 className="hero-phrase  ">
                    A sofisticação dos cafés gourmet
                    que encantam em cada gole.
                </h2>
                <h2 className="hero-description">
                    Nossos cafés e delicias combinam
                    ingredientes selecionados com um toque
                    artesanal e sofisticado. Uma experiência
                    única em sabor e aroma.
                </h2>
            </div>
                
            <div className='hero-image'>
                <img src = "cafe.png" alt = "Café" />
            </div>
        </section>
    );
}
