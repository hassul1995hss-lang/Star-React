import { useEffect } from "react";
import SvgSprite from "./components/SvgSprite";
import SplashScreen from "./components/SplashScreen";
import { initStarPOS } from "./engine/starMain";

export default function App() {
  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (!cancelled) initStarPOS();
    };
    if (window.StarDB && window.StarDB.ready) {
      window.StarDB.ready.then(start, start);
    } else {
      start();
    }

    // Sidebar toggle (Ctrl+B)
    const btn = document.getElementById("sideToggleBtn");
    const KEY = "star_sb_collapsed";
    const apply = (c) => {
      document.body.classList.toggle("sb-collapsed", !!c);
      if (!btn) return;
      const en = document.documentElement.lang === "en";
      btn.title = c
        ? en ? "Show sidebar (Ctrl+B)" : "إظهار القائمة (Ctrl+B)"
        : en ? "Hide sidebar (Ctrl+B)" : "إخفاء القائمة (Ctrl+B)";
      btn.setAttribute("aria-expanded", c ? "false" : "true");
    };
    let saved = false;
    try { saved = localStorage.getItem(KEY) === "1"; } catch {}
    apply(saved);

    const onToggle = () => {
      const next = !document.body.classList.contains("sb-collapsed");
      apply(next);
      try { localStorage.setItem(KEY, next ? "1" : "0"); } catch {}
    };
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === "b" || e.key === "B" || e.code === "KeyB")) {
        const tg = e.target && e.target.tagName;
        if (tg === "INPUT" || tg === "TEXTAREA" || tg === "SELECT") return;
        e.preventDefault();
        if (btn) btn.click();
      }
    };
    if (btn) btn.addEventListener("click", onToggle);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelled = true;
      if (btn) btn.removeEventListener("click", onToggle);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <SplashScreen />
      <SvgSprite />
      
{/* سياسة الخصوصية والاستخدام */}
<div id="policyModal" className="pol-screen">
  <div className="pol-wrap">
    <div className="pol-card">
      <h1><svg className="i"><use href="#i-shield"/></svg><span data-i18n="pol_title">سياسة الخصوصية وشروط الاستخدام</span></h1>
      <p className="pol-sub" id="polSub"></p>
      <div className="pol-body" id="polBody"></div>
      <label className="pol-agree" id="polAgreeRow"><input type="checkbox" id="polChk" /><span data-i18n="pol_agree">لقد قرأت سياسة الخصوصية وشروط الاستخدام وأوافق عليها.</span></label>
      <button className="add pol-btn" id="btnPolAccept" disabled><svg className="i"><use href="#i-shield"/></svg><span data-i18n="pol_accept">أوافق وأتابع</span></button>
      <button className="add sec" id="btnPolClose" style={{display: 'none'}}><span data-i18n="pol_close">إغلاق</span></button>
    </div>
  </div>
</div>
{/* شاشة القفل وتفعيل الترخيص (License Activation Modal) */}
<div id="licLockModal" className="lic-screen" style={{display: 'none'}}>
  <div className="lic-wrap">
    <button id="btnCloseLicModal" className="lic-x" style={{display: 'none'}} aria-label="Close"><svg className="i"><use href="#i-x"/></svg></button>
    <div className="lic-brand">
      <div className="lic-mark">
        <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAIAAADTED8xAABUtklEQVR42u19Z4BdVdX2Wmvvc84t05NMCklIT0gjgdB7LxK6qBQFsb4foCKigJQXRZqioCgviJ1iwQbSBOkkpEB6771Mb7ecvdb6fuw7IUoRkTKZOY9BkskMM/fc/ez1rI6qCgkS9FRQ8ggSJARIkCAhQIIECQESJEgIkCBBQoAECRICJEiQECBBgoQACRIkBEiQICFAggQJARIkSAiQIEFCgAQJEgIkSJAQIEGChAAJEiQESJAgIUCCBAkBEiRICJAgQUKABAkSAiRIkBAgQYKEAAkSJARIkCAhQIIECQESJEgIkCBBQoAECRICJEiQECBBgoQACRIkBEiQICFAggQJARIkSAiQIEFCgO6AZEVnQoAeDURMHkJCgJ579zc1NeVyueRpJATooQT42e/+PGfREgAQkeSZJAToSc+dKI7jx16ZN23h8uRpJAToWWARAJizZPna5uL8DQ0d+TwRJf5wQoCehb9PnxsH5Vva3YIVawBANVFBCQF6hPoHQ5TP51+YszRTXlkA88LClQAASUQoIUDPIIAAwKuLli3dVBdEYTpbNm/d1rb2dkJMVFBCgJ6Ch5+fkWcC1SCMtrcXFq5eD0leLCFAD7j+lYhaWlunL1iZyWRJRVHzEExbvBqSvFhCgG4PUQWA1xav3NbckYpCJCXCIJWdtWrTlrp6xMQIJATo1vA3/LMz5ytaRLBoQmODKNqel3mrvApKHlJCgG6tf9ra22csXJ7OZFVFQS2BgGqUnrVqIwAgJSooIUC31j/T5iza0NAWhKGIqqoIA0iQSi/e0tTQ3IyJK5wQoNvqH0QAeOqVuY4iRLRkDFEYhoqGgmBrnmevWAcAyfFPCNBN9Q9ifWPTq8vXZzMZEGBAJqPWUmCYMA5SLy9fD6pJLCghQLfVPy+9tmhrS54Cy6hISMaosc6YgiKmMgu3Nm6pb0xUUEKA7vigvf6ZMV9MpIoCKKKMAJbUBkKElhodvuozYsnzSgjQza5/RFy/eeusFRvSmYwCAoIaQmOFDCOSJUEo2GjGmk2qkqighADdzQEAgJfnLmktqA1CRSQyoKSADOgAi0oFJQhTC7Y2b6prSFRQQoBupn9IVWctXp0ur1BERRQlIhIiRhUENShAam2dg5krk1hQQoDupn9g3eatyzY3BlFa0ZANjDFCBsgQIRIikQkMWAOp9JwNW0Q4UUEJAbqPAAKAWQtXNBU0FaUNGWMsWUvWBmRQUQmFkAliJEhlVrUUtjQ0JSooIUA3ARIx8yuLVgWplBKEQWCtJRMYEyiiU2BABlIkIXRBuMHRrLUbExWUEKBb6B9RBFi2dv3iTXUmCFHBWANEQMQADtQhCKIqECEAFFhbTeqlNVuEmRIVlBCge+DluUvbigRARIiIkTGhNdYQEjIhWqIA1QAZAgQKw0WN7Su3bIPO9FmChAC7pvgHIMJ8oTB76XobplhEVFAVCY0xURAQkoIIChlEQiUli2ipAYJX1mxMHmBCgF2cAKIAsGTVurV1rWhMLCwCCoqgRBBYI4iORUVjEQBFBCJVQo6iGRu35fL5RAUlBNil/V8AgJfnLetw4ESoM7RJPgeGFFgjACBCKqKqAKqKIDawq9vyyzZvTVRQQoBd9vpXIMT2jtysZevBBKpiEYgQOzMDRGgQUQAEQEFEVcCTAAGKYOes2wQACIkRSAiwSxJAAGDespXr61rQmB1xfQVg8b8UAZxjJ+xYUUCYHYs6dSwcRgu2NXbkcohJPDQhwC6pfxAAXpq7vCAECgCkCqigqooACCDinICCFQVh3yCGqizqWAtolzbnFq7fBElGLCHALqt/Ohau2hSEEXSOexAQBEBABTUEAMpOQABFUQREVRRVUCEWaIJg+qr1iQpKCLCr6p8Fy1fXtXVYG4oCISKgqiKCARBRBhUWFdFOAiArOAFRZRFmtuG8rU2tbe3JuJSEALuc/EEAeOG1pTkJlFAVwId4BFgU0BARKZIqiYoICJAAiaKCMqgqCCCarbl40YZNkJRFJATYpa5/RcS6hsZpi9eQDZkFyasbMISoCKIEaggIFNkZFRZmdipMIqCMoiQCom1gX1m1AZKhcQkBdiH4yP3Mhcu3NufIGBEREX//O2ZAEXCqYgCBFZiBmZhVRJmFHbKoqGOJHcdkZ67floxLSQiwSz3TUvxnWRilfTGcUVIVgwgI7EREVEFBA4itslExCoGiFbAKqCrMKuKcE6WNrYVZK9YmKighwK6kf7Zur5u3Yn06nVEVUEFQQhJVBEUCUEWEfL7to3sPHVweCDsGcMLq82HsQERZiEWY29U+v3RNMi4lIcCupH+mzVu6pTkvAKCAgKpCAAYBFRABAV2xWKbFU/YbP6FfJedyBpWFnUjBsWMBZhQGbwSMnbdp++b6pFE4IcAuo3902tylFETOMagYAIOoqsICgAQUEEqxMGZAzaD+/fYbOqCKYmVRUWW2oEa9HRAQYScAVNfhZpbWKCUPOCFAl9c/m7fVLVi5PgysigMQVfXNLogAqqBKBoWLB4wfAQDjdh84vDKNrmgArCqIoPpcmKIogrJI3qZeXLZOVZLRuQkBdgH98/Jri+pacoTILCyioCpiQA0AghKCiFZlgv0njAaA8mx2yuD+YZwnVVQRUWUhBVCJfX4AEcPUgi0N67Zux6Q4NCFAV9c/qi+8ugBMAICqqgqi4lhEBBQMoAFUVxyzW+8hA/r607zPiMEZdQYUFCwoKaswiloFBEBEa8NmNn5cSoKEAF1a/2zaVrd47Zay8nInggCogiqIAKAAYggQRYq5ffYYikTeqR01aMCAbApdDKoizKwgAKBe7wigKLgwNWP1RpFkaFxCgK6tf16avaClgy1ZA6jqa/uhtP8REVRBNEQZN2wQ+JJQ1Uw6PWlgbyi0owrHrvRliqJggEhBAKyNVmxr2bi9LlFBCQG6rP4hFXl+9gIbpGLHAMDKCMLq07qORQTAubhPWTRsYH8AQPKV0rDfqN0j51AEAUCVoOQuIwghqDCANjuYtSJRQQkBuub1L4IIy1avW7hqkw0DFicqqKiqCEqgoCAsFhFcfp+xQ1OplE8Se0UzbujgQZVpjh2hsWQQERGIABBINUIQ1dhG01ducOySRuGEAF3PAQAAgFfmLsk7BVUQBmBUERZkDsBHgQQkTkF88ORxO74IEUW1LJPZa3CtFNoBfFskqB8hDaigPn4qNli0vXn15mRcSkKArgdDJCIz5i2LogwgIiABIAiAirKTGMCJsCvm+lVlxgwbXNI/O7Fn39FDIy4Ae9OhBnxzsO7YIC+AzY5mrlibPO2EAF1O/wDA8tXrlq7bgtaKqCiCqKovAkUBYBZVaWtrnThy9yiKxMt9KPnGALDH7rsNrEgTM4GKCqD60BIAKCAigqoE0Zx1W52LExWUEKDL6Z9pry5ozTsFAD/kxx/szlknqhoQpgweMmXiv3w5IqpCdUXFuIG1yM7vSkVV7Cx9KLXTgFIQLKtvXbNle6KCEgJ0Of0ze+GKTCbbGfH05xpQVUVVNSAq5vMjB/QaO2IIABD905P3CYF9Rw21qIYMKmBn5U/JIxAlAEFsdPSKjwUl5z8hQNfRPyvXrF+/rSFMpViUyE86BABCAEIwqghSyLftPXZ4EAQs8gYjAACw5/DBfVIWxCH4r1MEXwVNgCgKzAJBOHftZnaOkrqghABdB9PnLGzqcI4VAETFd3epCgCqqCqISJr0wEnjAN5kxoNXQf1795q4Wy+Ki76kAhV3FlkqgIDG2NWNbeu21SUqKCFAlwASOedeenWRYsDMiIAK5Ms5S6MO0VjDMQ8Z0Gfk0EFv1D+dKkgA4IDRQyIpRoYsIgGSks8koAIioSoD1BXVL5NMVFBCgA9f/yDAqwuWLFy1OYgiFfaH0iChooqiKgCBonK838QxYRjKG/TPDiMAAHuPGjqgLPIp4VL1KIFFCoksKaqyqrPR3HWbIamOTgjQRfD3F2cXlURBERWAQRUAUQ2CCIgwqJan7MF7j387S4KoCn1qqvcc1MdwHlRVGKQ0JYVFlBlACQBtsGRrU7JSOyHAhwxVJaL2jo7Xlq5NZbKiooCsqoqxKqCyH4ILAOKG9+81cshb6p+dVdDk4YMDLqKqgoqyiqgIizpRUWBWANjaln9t1TpIesQSAny4BACAuYuXb6pvDsMUqKIqqgaIBAhABtEgWGu5UNh73IggCN5K/+ysgiYMH1wVGj8gkQCtKomoMJbai9U5dhTMWrkefMogQUKADxEvzpwPYFV9ZtcPwhUC0U6ASjrQAyaP/ff+tFdB1VXDaqslLlpjDACoWFVSAVA/UEVFNUzP29S4vSFRQQkBPlT909bePmvBynQ6I8IKIL5oh8WJKAggEGJczI8e3Hfk0EGqb6d/Sl61CiDuNWKwxnlREWVVERXrj7+KiiAikt3SEc9dvT5RQQkBPqT4j6oqzJq7eHNDGwWBKqj6mh3yox/8n8IwsOoOnTIOkbzE/zfvByIAHDB2+ICMAReDiL/jVThQRRFUARFmicnMWLYGOpNoCRICfKDwpfzPvjJPyIr6yh/0Y4CCwASBMYjKcVxoLwtkysTRnV/0TlSQ9q2pHtu/Ju5oByC/UgAUmZmYSRUUWNiG0cLNDZu2bQfAJCOWEOC/EDOl7qt/hXjx0Qne6ZdjJqKt2+vmLl2TyWRVRUEBNbRkUIu5tmJHU9YUBtdEI/uWHb73HoMH9AeAd1i84C3JvqOHmThPKszicwsEQABGAUQMAJGtK9KjsxaWGi3lja9gRxVdgreE7Tqn8K3ErO70GW/7t29xUb9+8eLrqyZ26i3Hnf751y/Ft7y2m1taf/SrP+XYAKGKImLKUkdbSybQw6eMOWy/PUfsPqi6sjydTsF/uN7C/2j7jhsx4Klpm1wRbCiqVlX8egEQg4QAzJqz0d8WrRk1YOGhk8a9+8f+Nu+B+k/QN3uo/+ZZvwN71yX6+z9oAojIPx3EzqeAby1m8Z/P43vMO1VmERVmEVEWFpHYcb5QzBcKcRw7x7FzhWKcL8T5QrFYjGPHW7Y3zF60cnNjTk3E7AxRQFBsbThs8qjzTj1+5LDdd3wDFlEVRETEd1jE73vEaiorJw0dsHbheputFgAFtAgOVETBQGmGEEI9Rnf8Y9aKbXX7DB9cmc2koyiwxhARIiEZgwjYCSDEzoeMpS6Df74f/vU9wHd2kt/TG/ADpgV+YEE0fbvxrqoiLL6GjB0zszAzi8Sx8x/xvxGRYuyYXeyYmdmxYy7Ecew4dlwsutixihbj2ImISrEYxyz+EItovlB0zDELszJLkcWJCHMcx35XCzMronPMzhWKBcdsjR/YjIpAhhAQwZIxUSpFZAsuBkQVDrj9orM/MvWYwwCAWUQ1sOZN+f9vA0E7Pu3FOQu+/ouHTVW/IgARGSQBVSIiVAVBQCQgCANjuFBpNTQUkAVQRBRSUE0F1hAaY4jQEKXCIAwoJCMKomqJAkJCtIiggKi+7tT7HAGSJQwIUcEgEqIlDAMTWWOJrDGGyCJaawiQDHnWBdZaQ4hEhNT5aURU+heRITRExhhjyBChb3zeCczsw7/dygJ4Sf3zX/zmyadfrOo9IF+QWERBmEURmSVmZRaOXb5QLBSLjmN/IzgWBWV1fmMKWROLGCQyxu/ZJUMxSyn8giiqlqyCokFDpKBEJIIMEBgDAE5EACxaMtY32wbW+OklxlpEo6qGQoowDDWFqIiqYIi8g7tDJcTMwkVEFFeIoPCtL31y30njRURErTUGoKW1dd2mbZu31bW2tWczqeGDB44YOpjIz4j+N/ccIgHAXqOHD+tdsbI9Z6O0E1EUAPLRJ2vIL1eyREUGE2S2IyKAOBBVVkUCJXRFtcaA8ftZFTqYjARGEJFVyXccizI7FPZ7mYDFuZiZJRbDYoHZOXWOFITZqoSEBKigpGBALaiygIKIqIpFRFUR5ZiVuWTzhVUFAVGBEA1hYCgKbBTadBQqgBMXBUE2HaSNfHTqcXtNHK8f1DTsD04CEeKpJ58469UFP7vvzzV9d2c0ThXJojHWWiQ0iNaQiiAqkBgkIrTGkiHFMAgCQ5aMDZGQ/OFGshaRAkJQtdaC76AFRUJmsWSAVFUEEISsQScaliweaumcCSL4NRaqAESEygJOgAD9eBJmYRJCBASRUpkyISGoRbFY/M5XPj1p/BhmRkRrzaYt2+57+B8vzV3W0JpjQQURdmWBmTxm97NOPGyfPccBgIi+jU+MCCKaSadPPXDyLQ+/hGEaFNCgP9ggwqiGSBVAQFScqiESIgZCotIPZwgNMBFZK4hIIIRE5AwFlqTkWoMRLTgOVIwIKiuLYSFWEbEsVoUlVudIBIHAcem2kNJqbwFhV5rjS6gFFY0FQNQwkgiLKitJXIw5dqWiDhURBpZ8HANRJp3u3asiZV2tK15w2jF7jttD9YMTQh+CBLr3l7/75k332Ex1EGVyRWcMGWvRGEQhpJItRkFEQ2gD64RFgcjf91b90UEENIqEgNYiKCIhkSFCBQVAQ2gIWUvihQD9QhYC9Jt3EZFFkJCIRNF/IQIZAhZhVYNkCRFUBFiFCGgnP09FU6GFQvNVn//4wftOdsyIaIiefP6VW3/xp7o2TWWzUWgJSXwFG4K4YoTu2P3Hf+asj1SUlbEIvTUJfCyora3twu/+fG3BUhAhGlElQjTI4M85AhmHPvGAYkgJAQ0hGgJBVCJGBGMFAYnAoAKoIUMYkGEBFn/ERZlJhIT9wjIUERF0YkWUnTKjMimoAAELi0FkFiqV6ak6BmFUAQUUUHYgrAIqQgoEoOzYlXaDFB3HjlUlk02XV5b3rq4wLr/HgKqLPjG1f5/eH7BTaq677roPiGpYag/ce/L4A/cZ99wLL9U1NGfS6TgusHPsnKp0OmqdV6x34Qi9U2fIX9so/qIGIDI7uXV+88SO20MBQUq9iSgA7BeVqgpo565S7BSgqiKiiKDsLSMaP4PNJ7dQX1cm/ptFNsi1Npx70iEnH3s4MxOiIXrkqReu+fHvJFWRTpep+rEmgAAsyoomjDBIzV+5cdbcBUP69e5f2xsBRN7c1iOiiqSiiAu5mUtWBemsiAJI548CCCT+R0KfhiDdESpARQAkf5EQoBIZ/5qVCBBBgRDU76hXgc6AqQH15Rj+ByMAVCVgA6CA3rqKIiFQ6epEABRR8LNbvGH1845eb2RGH1DuiIv5WByZIJMuryrrXVtT1acmyqZaGusO3WPQ5ed/tKaqkkWouzrBO+CYrTFbt22/5Bs3Pf3ygsqa2mIcs28TJDLGRKG11lpj/BEiiwjo/6iIXpsYQosESAIIoGQIQIkIEYk6zQgZQTAICuiVd2emtWQDtKTr1RJCZ6ZWCRHJYmm0LSCaTscQAQQUQANjivn2ycNqb73yIiJSAEM0Z9Gyi79zN6QqBaikkr2Hh2qQWEuzc60ldcU0xWcdtd85Jx9jrWUR8+YtMgoAhWLx8jt/taC+ULBpUbQ+M0YERIoISP6aR2/kjHGIaMAgKhlBZEQkBCIgVGMASRGMN0lEoMDMIOL3VaIqMqtXKY5DARIGZhQBUGEFFRUhFWUBFVJkJyrOKIiKeDMCyk5QAJWLjmMnrIDGGEtl2XQ2m0ZjnDAoKDvtaDrv8L0vOPlYQHx7WbjLW4DXnQEiZikvLztj6jG59uaXp88Ow0xJ2wAKcxy7OGZVRVRDZA2RIQQQALQERIbIEjCIvwv9DCnyUZHO28zLe0tESFiK8KElUtjRtd7pDfhMKpayu0Sl38GOuW3qA/34eugWOOCOb1/6mZrqKlElxLb29iu+d29j0aKxniuGkJBKBgSBvEUjFVVFQhu9tmTVgiXLhg/s17u6St8sSuYNT2DtqN36vjxnQWwiIQNaGppb6rkv3b2l5TPev/ZbiUv76InAWw1EQAOgpvOryG8sBjVgUIGw5BaLKioYVVU14Adz+TYHMKCoqiKsoN4JJvCpaFSx3i4DiGqBuSAi1kYVZb1qe/Xp27uiVxUEURGg6ITISLFQobmvn3XcaUcerIig+qF0OX8IBPA5URFFpCMO2W/wgJq/P/NCMdZ0FKk4IH9excXFYqFYKMQxq7UmMJaMcSwCyqJEr9/QiD5OR0SvH2oAJEJV8XcrEQLSDvuuoASEgAJA/i9AvddBr7vIqABIoIoi4m9NJ5wOw1xLw4WnH33ofnt32i363j0PTFu8KUxlRZxB2mFo/HwsvyAMsDTmDRWcSpROb65vfWbabOR4/MihRPRGAYCIItKrqnJQTcX0eQsdGCDD6n19A0CIBKJAQIilWXLeQ0JAVAVCIEENDCKQdBpJRGIAJZ+aKI2u9u6OUQAEYQkQQb2C30kk+P5MQAJFf/eAL9UAAgAFVikKiLWpimxV715VfWqyFRUcRgWgnFOnqqIpazjXNrE2e90Fp03eY6SI0s7XS08gQGe+Q0Vkwrgxhx8w6dnnX9i0ZXu2rDzm2Jt+g4hACpArFPP5QrEQA2hgA2uNJQNAKmKJANSSIVCnPjXk44RQYoOCqlcz/jvyzuoCUE2pnlgJqVT/UBpDAggKpYII/wER1cCYfEfbxKG1X/v8uQAICsbQE89N+8nvnkpX1DhmBbDWGrI7XqWWjgkCYGCp5K8QiQjYUEwwbe7SJUuXjxm6W1VlhbwhGeQ5MLh/7dA+lbMXLGnpKEapFCA6EcWSxyOlzCICogAKdl4BiIrqT7l/Jl73ezPp02KMpH6SEXjfwfchAHknSgUUCZD9Bm8pCX8VRQRCUL/yXrQo4BBtOlVeU13ZuyZVWVm0YQ6o4JS9P6RgiLJWua1+6p7DrvzUaX1qqt9K/nVnH+BNXYK6+oZLLv/OI0/PrO7Vx4kPQBL7oAeWCsKcMJIxYZjNpKJ0FIQBkVFQEGAABTVIqooEfi5JKfGpaq311cveUXQKAupleohGEZwqKJBXUCW9RACKBOztQ6ftMMpYaL73xsuGDNqNWcjQ9rr68752S4ukyAQKSoD5YjGTCsMolY+dIQSEAJEBwCs3Ee9QAiqLIkIUBMVcW1Wgnzvz2OMP3f9N82VeH2/eXverx194buHqxqJgKk1hRo0FpNj3zBsEsjECEiEhI4ZEalHIMqASIhlvEJH8kUQgVCTy+luEVEgVmI2oMKMwKoBjW9phLMoi7Ixvzgd1zjllRIrCMIjCdCoia51iUbQoIt6eiKJqAJgiNC6fLTafc+hepxx2wL+NBfcUAvh6AX8NXH/zj75/1wOZil5hVFZk551WBdXSbSWgKAqxqhhKhTadSaWjdBRFYHwsQnzA1Hi94qPhhnyJsg2I/JsNIAgipaiJ8bRQBFBE9VlSBHDiu85VBHy/S2i0o3HbNRedc9LRhzELIhDRZTfc+cycNWWVlTGLIYoLHXsOHxC7ePWWJpspYxZEVAEi8HOiQf3p95EnRUIAtMagcNzRfPy+Y7/wianlZWVvxQEAWLluwxMz5k5bvGZDU1uMgQQhGxuEoQ2sIwvGkjFqUAiJjCFkQkeGQZEIfRqYOvWZCpYcYkQBUgBRo8yOgQVZlNlvKyN2wgyq7LiUvyTC0ESRTQfWGBsrsGiR1WdLEBRYCdQb1qwxttC+WygXnXTYxJHD3kk2sAcRYIcmQcSHH3v6smtua2qDiqrqXByXnhSo+ImzioDKWnLKnDAhpVOpTDabSYc2MEQWEHP5goojRGuszwohorEYGosATlgAnXMGgFVAEUGICFDJYGCtKoTWhqENA0uE1ppsKtWrsjwTmT2G7vbxU0/wlZeG6A9/e/pbd/+xqldfr7oL+Y49h/X+4TUXO+d+9ofH/vLcbEhVABrn2Es+QEAiEfX6mQisNarAAkQQkGltbRzRt+KST5w0edzoN96RJXWHCAD5fH7lhs0LVq1ftbVuY0NrS64oCGqMIsWAMQD7oJliUcEROlAGEjJqLBAR+ayCAgAag8YYMkZ9VNSnqkSdn27k55sKqDopBRzCVBSGgRpyIuIcKagqqb8+AFStqinV2XKG1OZa9xvY6wsfOaJ3ddU7rAfpWQTYuQ5k9dr1l11163PTF9bU9s/FTkQIfbO5zxKUAiYICKhO/LECYzAMgnQmCoNgyG69CBhUKirK0lGUSaXS6TCdCqMgCKwNrLHWpqIwFdowDMPQRmGQTkVBYKMwTEedv0lF1hpjjDUU2GDHMGd/IIhw9boNn/r6LRJUIFlFNIABt977na/sPnCA/8xnp8/66UNPbm9nE2bzhXhHGg1RgUgUUbm1rTWVSmXLyhyX/GlxxZQWzzxyytlTjwmsfRNT4FdN7vRBYc4VCsXYFV2cL8SFOM7HccG52LETLcQu57jgOGZ2qrFALOJUfc2VgCqg8xF+UBEpMosoixYdt8fcVog7BOqY8mhMYG1olcjnymJVEiFmUCUFYPFBKlRAVgMQoKY0zhRaT5086mNHHETGdAXZ03UJsIMDzO7bt/7kp/f9LSyrjgWEBRFFxQcmS56lAqjXM+TDOESAqh353Mc+cuAt37yoLJsVYaL3prJKS96yTxUpAnz+qptnLt1UWdkrFjFkW5vqLj//pE+ccqwP5nivY8u27Xc9+Nfpi9eqzYiglBJqCkROpDodfPLEA1+YPW/mkjVllX18vsKHTwvtLZOG1P7Pxz4yYshg75b/i2Dw1sDfBe9R8khfL8tUBQVRdSIGYdnmbbe+snhFTDESizoAFTYCqmr87CNlVCH2hgICQhRIkabiXH+Kzzt0yoETx/67gsgPBx9aFOhtsgQiQmQOP2S/YYNrn3n25WKsQRQxS8kXAC1lHn2ob0fPB5YKrTJR9NrCxX9/7sUD9p7Qp1cv5xg6l9TtaHyRnf8FO/7v9T6SN4asSillRFE1RA/+5YkHHn2psrI3i5ChQq59nzG7Xf75s6Ezh+2jN+VlZYfvNzkT4JLlKwtObBCWvgeSc65/dfpr551ywiH7lkdmwZLleSdBkFIVUQ1T6W1NHc/PnBORjhk+xP/X/iU65I8+lqZQ6z9x9fXXu9Ovnf/qDeX7UFpi7wuoCYmQyBqzZtv2e2YtWOwoT0HB/+w+VKCdX44+2qaoUCoUEkgbTBXbJlSGXzrpyAkjhoo32l2vfbPLEWDnCOnYMSMPP3Cv6TNmbt5Sn8qUxSylRXO6491S6Mzp+uC3IqlCOlO2raHpkcf/MXRg39EjhnpD1xkCL50bQv8Wl37/tvgn+WGI1m7YdO0dv4zKalQJVFHZcu6Wyz/bu6Zad0roeFsBiGNHDN1n7PBVa1ev3bQ1CCM0JKKhsXXNrY89N21A78oTDt3/oEmjV65es27LtihKESKLGhsCBTPnLV22YuWEUUOzmYzvpnjTU4T/MUpNnDv/2vll+tf9/ILFd06fv0ijdhM50R1hMvUDWdQnIUr14qVKCdVAxbbXH717n4tPPqZvr5ouJfp3AQL4t5OImLlf3z6nnHj4qtWr5s5fms1kgVBEja94w9LkTQQURSQw/nq2RhXKsuUURI8/9XyuvW3/KRONMczy36tPf39/+46fra3rCKOMKFvC1sbtF539kSMO2ueNUW1/jESkprrq6AP2RldYuHRlwUEURswS2LCtwM/PnNPQUHfoPpOmHnGAxrnlq9coGGsDFhFFG6XXbK57adac3fpUD+zfFxHe72WpPrddLBR+9dKs3yxetz4sb6WwpLgAja+GVQRQAvS1IQilcCeC2Dif6mg8d+8xnz/xyFQqkn92VxIC/MdyKJNOn3riUZkIn39puqixQShSuoYMoOy4+zuLzxTAGB88pShbMWvO4jlz50+eMLq6qoL97t53e3r8+X7ob0/96ZmZqfJehTgOrcl3tB44YcjXvvhJHxd6Kz6LqjVmr/Gjp4wdtmr16o1bt0fpDCEZoiidXbhqw3OvvLpbbc1JRxw4edTuK1at2t7QFIRppxozh+l0e1GffeW1tpaWCaOHec/4feKAP/2b6upuffLlv25sbkxV5NB0ui5UMrigCL5wylsDMKqgYgDCQscAzV16zAGnHrSPX4TcxZfZdGkC7FARqrD/PnvuO3nM8y9Mq6tvLisrY2bqzOFDp3vlPQQfL0VCUHVOsuXlGzbXPf70cwP79RoxdHd/Ft/F6fHiZ9WadTf8+EGIKmPHCqAqlaHe9I0vVpaX6dtSy/+ViNT2rjnu4CnIhUXLV8aKYRjFokGUac65f0x/rbWl5YRD9j3+kH1bmhsWrVjFYKy1RcdAFEbZOUtXvzp/4ZD+vfv27iU+efHeHS/tlOkzliy/9ekZszoon8rGUvLAFcEgGATxSefOJX4+iGxVAyLKNU8sM9889ei9Rg3vsqJ/FyPADnXLzEMGDzz5+MNeffW1xUtXVlZUgZKon0GLAOgrn315i1806pv0WNgGqY6CPv70861NTQfss6eh/1gOeS/ZOXf1d+/e3BwDGRGx1rY0bb/8wtOnTBz7DlP63pe11u41fvSeIwcvXbFya31TlEo7ESIKo/S85etefnXu0N1qpx5x0PABfZavWZuLfcE0OtVMNlvXkvvHtFmRgXEjh77RM/4vL34VfuCFmT+avmCLrSgEUWfdVKmko7PwCnbU0qICqIBwBJzuaJk6pPbyqUf1713D6t+UXQC7AAF2yCFmrqwo/+ipxzU11L08Y04qnQ2sLQXsSqlc4wvOSMGHMQCAAGPn0FAqU/bCK6/NmDH74P0mV5SXMfM716Yiagz95g9/e/zlBVG2InZsDLW3NZ54wLjPn3v6f1TQ4mvsRKR/be9jDpwc51pXrdsIZAwZJ5xKZ+rbis+88mpcLEw94sCh/Xs/Pm2ODSPsDLWEQSg2mrVg2dYtW8aNGJxOpf57DvjTv72x6bZHn/vD8q3tmeoCGu50xXy8iLzqBzAEAORL0xUwAM24QnWu6bN7j77w6IOiMJRd5/R3xTzAvzuIpXjCA79/+Ipv31XUMJXOFJyz1rKQU1ZVQPVdZoRkLBpAIiIDiBiFtnH71trq1A+uv+zAfffyR+ffnh7/TRctWf75q34QVdayqAAwx1Vh/Mtbr6iprn53UmTHa5k1b9Hdv39sbV17qqyiUIzBGIOQa2/eY/f+jmFdfbuSEd/KTOSLNUIbxPnWkbUVnz3juIljRrzr+HpnPS3MWbnmB0+9siyPkC1nBURkAqaAjFeMIL5HCXx3gfFpmTRAtqN1KOQ/e+DkvUcNe9N8RWIB3nuXQEQnjh9zxCF7TZs2c8OmbWXlFU4USqXt6gOcAEYYjCkZbEJEJBHJZsraOoq//fNjlWXpvSaO/bcqwh+RQqHwpWt/UN/OQKGAhoHJtdRd9cWPjx8zUvVdxvh2tMgN7Fd78F7j6uu2L1m1LkpnFIBZUqnMpobWho6CMQH5LAeh+i4wgJiZbNRedK+8ttAC7zF8yLvggL/4EfWPL8+++R+zN0Jaw5TjUsEsKQACi5T6TzvX2osvGicoI6joaD6wKvjqMQeNGjSg87+2iw1q3MUI0GmW0TEP6Fd76olHrFu3eu68ZalURjqbGkGRkPyJ2VH26CWKrwcOgihKZ//+/PRNmzbvv/eEVBS9jUvgxc/3fvLrx1+alyqrFNEgMO2tDScdMvGCj53yX1bz+oyEj3QdPGViWYivzlvkGAIbFlxsA2tNAIoMaoxBIgMGShXeBAgKBEH02qJlhfbWyWNH/UfOvS9JaGxpuf2Rf/x63pr2dKWQUVDTmWAGAAtqCKTUQAOdFwkQYjm4vvnmkwb1+twRB1RXlEuXj/Z0HwL8U4Q0kz7lI0dVZOzTz74kQFEYiighKZIxBFhaT+d7vIxP/hA5ZiRTUVU9b/HKF6bN3GPE7v379XnTCKmIGEMvz3zt23f8OlvTp+g4tFZdoV+lvfEb/y8Kw/ck0FHKlwGMHTl0ythhK1eu2lzXGKXTnc02pYwfoVFA9u1eiAgooLHjMJWZs3h5v6rs8MED36rD+A02DYhw8eq1tz78zEtb24upCvF+FIDRktAX3wKq4u2pj34SYkhQ7grDuP38PUeevv/e3g3bdRd376oE2ClCqvvuPXGfyaOfe25aXUNbeUWlAqiw+NVCIoZKFTg+9csqUWCRTNFJWXn59saOR596vqYiM37MCO8R7ThAPonb3t5x0VW3tsYGgxAAQ0MdrXU3fPXCUcOG6HuX4tlROtGnV/XRB+4FLr9w6UokG4Yhi29kJ19OKr4ovBTmhdKEHxssX7nqqP0npaLo7bXQDqHy2Ctzbv/7jFUcxFHGsZYOsZYaI0rNLuC/LyqVmkTLDFTn2yal4ZJD99l75DB9r0OxCQHeZYR06O6DTjnh0EWLFi1fuba8rFyEVcUQBYTGGp8hM4bI+IYs6lxiLWSsUPjsS7PaW5v333uCMfRP4ofoljt/8eyspRXVNY4lCIOWpvpPnHjQOad/hFl2/uT36uWIqLV28rjR44YNWLN6TX1zaxilfbVNqcUXybf+7Ej7iWoQhg0NjUP6Vg8fPPBt1AiLGsJcLvejvz71i5nLmoLyHFrfpuiHamBpQbHfcAN+aIyCsigCZkiq880nDa75f0cd1K9XzS4q+rsVAXaKkEplZflZpx7b3tb04sszgzC0QeBTxL5ByhCxqrAikLUGkEotkqIKkMqUzZ6/bP6CBWNG7F5dVemvf2No+qy5N971YHmv3ixqyLIrDutXfstVl1hrfWHR+2PWQFUG9O1z1P6TudCxau06ATI2iEU6Wyx98Q0KKKBvTcS4WKzOhAdMGvdWcRh/+tdt3nr9A397el1jnCpnAAGMFcmQgVJ+kHZMC0AEIgYAQEsUSdw733z+pBHnHHZAGIayK8uefzo80C1gDIkoorn+ikvu+u7lhtvam+tBXOxiYVZhU1IQagPqdPLQlVI7VHRS3bvvM9PmLl66wg/MAsT29vZb73ogyFQ5AVE1qIY7rr7k/LJs5n21+9jZMZxKpS48a+pVnzmzf5mJc21RYBRUdnTz+nooRIMIqkEQrttSDzsPL9pJ9KuCIZyxcOlXf/anGdvzEmQcs7CAiAVEBWE/Uak0ywcAFNR3IwUEQaFjmLZ/46gppx4wxbdYU3dZy9F99gP4MA4znz71uIfvv2OPIb1aG7amDAo7BGDH1iAhsVMVVVBmLi1gVwnINNbVHXng5KknHO3fdUK87f/uW7mpIZ3JqlpDprFh2/mnHT1lz3HMH0RtI5Gf6ih7jR9z62WfOWrSsLi9yYAaMoCqAMpiqXPUCSggFpyDN8zY9m4xgj7wxHNX/+bxTS5SE4pzwOJYhdlIjMwCgqDKfioA+hFiyJIWTrU27lcON5x21H5jRnWdVsaEAG9+dxpjmHncHqMe+d3dpxx7wLYt6wjFOWGV2An4EnkRZWXxzbFIoMr5lClc/v8+CQDCYox54h8v/vHv08ur+8SiURS6QmHK6EGfO/cMEfnAGpp8SayIVFaUX3bhx7/8seMymi/m2o0hx6KALCIiRVHHCgqZMIB/HubPIkTY3Np67T0P/PjJmblUlQNSYT/phZRBFJygMKrf/aHK4DvgQTSI81HLtqlDe1//0RMG1faRD3xsW0KAdyeHjO9E+fmdN33z0k+3Ndcpx0gmdiziG14VRK2fGSJiCbdt2fjlCz86dPdBzrExZtv2upt/cn9UUROL+ARUyhS/+aULwjCAD/z+K5kC1eMO2e+2r316n+F9OpobLJWmtjALsxoyhrC2phJ26oxhUUO0dtOWK//vd08v2wpl1QUWVQFRFUUAowLsRFjZN3P5wW8KAiGSLeRqi82XHDLpK6cel02nu3hVc0KAN9UPevkln/31nf+btnGhvSUVRSz+wyoqqoIgAUFLY/1HDp9yzplTmdlXlP7vd+/eWN+BaPOFIiI01W274Izjxo4ZyR9SY4fPl7HIoP59v/OVCy8+48iUFgiAsDRGjBCA4/HDB+8ggIgYwtmLll36k9/Ory9quiLPyiqoSgoooswqan3uXBSZUfx0RIkMmXz7+Kx++8xjpx4wxceaqZvu4uu2O8J2JIyPP/qwh++7fdKo/vmWhmw6JQAi4ssNEIFdXJ0Nrr3s814dGWMeeOhvf3nqlXSmolAoElFba/PEkf3OP+vkD10AmE5Wn37soUdOGZvLdVhjS5kvkX6Vmf0njQUATxUieuHV+df84s/bXBCjdb7qCQD9rlUVYVZRFVUWVEFVFQaFDFHQ2nB4v+wNZ580btjuJRei+26i7OZL8qwxzDxy+JCHfvn9c049pHHbJguI5EcdokHT1FD3tS+c3b9vbeycsWbDxs03/fj+bGWvOC6oOAsSQeHqSy6IohC6gPPnm0VVpaG51Vjr+9EiQ1poP/GgSTXVVX5mvyGaMX/Jt+57tD2sFArEJ3n9gNvOFmJCPwGRwTNCwSJk0FXmGz41eei1nzipV2WlaNea4JAQ4N27BFEY3Xj1pbdc9TktNLl8PrRBEAStLU1Tj9rnrNNOYBZCRIAbfnBva07CIGBxgcGWhq3/75yTxo0e8cFEfv4tfAHp7PlL5y5bl06lhNUQqiuOHlA19cgDfRUPEa7ZsPmWBx7jdBUDgaqfjusXupjOAn8fzUQ//VFciJqRwkBpu/TYfS844Qizixc4JAR4E5eAWc756NTf33PDiN0qCm3NAcGQfpX/+/X/p6W0l/njw08+8o9XKiurWNga6mhu3Hv0wE+eNfWDjPy8DXyNQ3t7xz0PPa42Mog+uWFc7jNnHh9FkZ+/my8Uvnv/w9sKyOIXADKoEIjxw92dIAAqqiqBECioBgTa0TQ2A9ecdfwRe+8pr49ShYQA3cclMIaYecK4MX+495bjD52wbd2yr//P2b2qq9g5Y8z6jZuv+e7dNl2eKxScY4mdy7de+aULrbXQNSLfngC/+NPjq7Y1C5qiiw1hR3PjqYftNXbkMBHx868ffPy5uevqgyjlmFVK08r9VHMQhtIOMVYWcQLsImBprj92eO0Nnz5z9JDB3tXpOdvnLfQklCKk5eU/vOnKU4475IhDD+xshIXrbv1JawHLKspcHAeWmuq3XHrhGePGjPyAlxa+vfiZMXfhn56dma6qjZ1DgEJH+6j+VeeefIyfc0qEazZs+uMLs9MVlUVmA+hADQAjAnJp/rn6kbwGQQkVi0XNNX32mP0/fdJRiCTSPWOdCQH+VQ4h4tFHHAIAzGKM+fOjTz3zyuI+tf06cnljbVtb436TRl7yufO6yEAb/wO3trX/8L6/YlgOqhaJEAqF9kvO+3gYhjt6ev7w1IvNMdqgVOthEESVAEsVFEB+fp6IWENxvr1vxF87/5RD9prodWC3d3kTAuyIpfiV3WAMrV2/8ZY776uq6edYyRhSqQjopisvCYLg/Z7A806vf1VDdM/vHllb15Epq2CRVBi1NtSfd8LBJfGDiIhb6+pfWrjKRClmB4CijEh+B4wIKKoi+pmNmYAKLQ1771Z91XmnDuxXW+I5Yg88DAQ9Fb7uUpivuOGO7W0MhmLHQWBbmhq+ftF5o0YM6zqRH0P08qy5jzw/J1tWEbNDoFx72+iB1Z84+Wgfp/drNabNXVTfUQQyfu2ANaWeAQJFUiIlFALIGAhzjWdOGfn9Sz41sF8td+GxbYkFeJ8PljH3/Op3z89a0ne3oYXYmcC0NDUec9CEc8+ayvLel/u/e/HT2nbXbx+FKONYDCKqmDj35U+dG9igVMMMAKCzFq1CClCUAJ2IQTTGAIEqGlAnYsiQFKrJnT/10JMOPWCHbYEeDNuTT/+SZStvu+vBmt59C8WiIqFwbWVw/de/qKUVeV3g51Q1RD/93cNrtrelyipVOLBBrqX5C2ccMWLIIN+R7EnS1NyybP3mIIxE/LI6FVGn4lfsAEBkjBZzo3qlLv34qaOH7r6j6BV6Nnoi+321TLFYvOya73U4ywKOXRRQW9N2nxUW7hKBfy9+Xpjx6iMvzonKyoUZycTF3KQRfU8//rAdDrqvfWtsae0oMhI5FREHoIAqwswOhQ0qFHMT+1fc9MVzRw/dnUuxzp5++nsoAfzRueP/fv3SrMVhOt2Wy1lDrU31R+4//vSTju1C4oeoobHp/377t6isUgUYFFQjLV507qnGmNcr/1UBYGtdQ95pqWcMUTv74PxgdFTiQv7CqUdWV1U65h4ue3o0Abz4mbdwyffv+V1N3/65QlFF40KhMtL/vfyLOyZedgkCAPzk/j9ua4spCBEgCmy+remTUw8fOnjgG5PTrR05p4BIoH7LY2mBsEXycyOd6Ir1W3pOijchwNuJn69dd5uYNNkABAOyzXXbrrrk/AH9+naRqgdvox595qUnXllo0+WxkzC0EOcPHDf4jBMOf9PshDWmtCgDVVRBUFkAQACciBMHNnz+tYXveoxXQoDuI35uv+tX0+esLCuviuM4FQUtTXVnHH/gaScdy8xdR/xs3V73kwcfDdNVxaJjFhBXnYIvfeoMIvOGKxwBoFdVpd/wBYqd61/AiYifcyUahtGSDdtWrd+IUNqQmaBnEcCLnznzFt5+z29reteyOEQTx/n+vVLXfu3z6setdY3IDwLc/ovf17XFQEaYA6K4veW8qUf071v7xtyc/1O/3jVlkRV2qEIIapRKewSB0HhB1O5w/vI1nmXJ0e9ZBPDip1AoXH79DzQoI2OFNSDsaK679epLavv07iKFAD7y8+jTL/5jxuKysspiHCtAe0vjvmMGnXDEwW8qfjwfelVXDu5THTvnZzv4QUKIRGD8qnoWtWFq/sr18GaTIxICdPvrX4noljvunbN0Q3lVlbAEga3bvvnTHz/+uKMO/Y9Gpb+vdz8Rbd66/Y5f/znKVsbCCKgiGcNfOOe00lqvNwOLGGNGDerLcWzJgII4EEZjbGmTpB+tZezqLXUtrW07Fq0l6BEE8JHNl6bNuvPnf6yq7lPIFdBQrr1t1OA+V3/1f7rQCjdVFbnprl835sGEgQgHBlvqt37qlKMGDujHb92T6T+615jhRhyoKiuCgEIciygoELOqqCCu2d48b9kqgIQAPYYAPp6Yz+evuenHNlXBoqIYGJK47ZZrvlRWloWuUe7vefjAX56YNn9Npqy8WIwRqKWpcZ8xg8466ei3Z6n/+UcPGVSTDcVx5xpMQFUjQAoG1QKCQAHs83OXvO46JAToIeLnez+8d97SDVE6UygWbWAbG7Zd+IkTDz14v64ifkSJaNmqNT996O9lFb3YCYBysZAld+UXP/lPaa+3IICq9ulVPX5I/7hYACIVABWDpUknBIRAoGCDaM6K9a1tbYSYGIHuTwDZSfxkK2pix4EN8h0dY4b0+8Yln+0y5f4AoM657937+5wEAgCAkbG5lvqvXHD67oMGvJPshD/N+48fZcGRX/st6lhgx/re0pwsu7GuefGqdYkK6v4E8G9wa2vbV6+9DYMKUFRWAiDuuOnqi7PZTFcRPypEdN+fH5+1ZH2YThedI0MtLc3HHjjx5GMPf6flyogAMHmPEZXpgMV5x8AAKoqfJCqgBpEQGMzsxSshCYV2ewL4C/4737976apt6XSGxaWioLmp7uJPn3bgvnt1GfEjhmjpyjW/+NM/yiuq/B85LvavSl32uXPe+WgGQlSAgf36DOvXSxz7ZY7+S32C2G+6LjJDmFq4ZmMXefkJAd5X8WOee2nGT+/7W6/efQuxs8Z2tLdNGjPoS1/oQr2OABA79727H4gxJGMJTSYKtNBy2YVn9Kqu+o82f6kIkZkwYpC4ApJfoqyg6FSdAgsURRjQRqllmxo3b6/HRAV1VwL4jtimpuZLv/m9KFPJoohoDblC67e+8cUojLpM5EeJ6Fe//+vsxetSqaxzDkBbmupPO3KfQ/ef8u56tcYNH2yUFdCv8fULlRjBkSr6mUCmpchzl68BAEkI0H3FD153851rNjZGqWzRudCauu1bPnP2SQd0KfFjaOHSFff89rFUeWW+mBeRfK69KkWf+fgp72IDhaf0HkMH9a1Mi4v9SF0EQINkkABFQREFwKGZt3ItQFIZ2h0J4MXP35545r6Hnurdp59jjsKgtbVl/KgBV3/tC11J/GC+ULju+/cWJFQGF7sAsdBcf/nnPlZZWeE/4T+qWvPB0MqKirGD+6kr+o3cqupYHYtf+C6IsWqYzizbsLVQKHjPISFAtzr9iLhp85avXvuDsvLeOxrbSXJ33PiNVCrVZSI/SoR3/eoPC1duSaUy7DiyZvu2zR897sAjDtqXWQgJsbT1450rdS9pJo8e6vJ5IkQFAT/8EwRQkBRQQU0Ubm0trNm0FXq8G9DdCOAbPr7xvz+oayoEqVQsYq1tbth65Zc/NXnPcV0q8vPq/EW/+cuzNTV9ik4EtK2lZXDvsksu/ISULmu4455f3/ObP3jGssg7MgKAADBx9PCyiJidbw0Dg2QJjAHyC2QNWduuuGD1+oQA3YoAvqD/vt/99eEnp1f3qs0VisZia3P94fuP+5/PnN1Fxpx4bZPL57/zw1+pSfvqzdBQvq3pqos/VV6WZWFj6NmXZ/72yVd+9pcXvvadH23ZVmeIxI9+fvu3kxAAhgzsP3xAn9g5RWRCNahIgARI1hqyVoEwSC1YsxEAqGdXhnafFy8iRGbDxs03fO9n1b1q4zhGRFTNhnLTtV82xvh8UNeI/ODdv/r9ivV1qVQqdi4Vhk2N9eeeeuRB+052zMaYlta223/1J8xUZqprn1+w7nPXfP/pl2YQkd8l/G9uAREimjxmWDEuoiUkJDQKhAiG/AZUcqpqoxVbGhuamnt4ZWj3IYAqIMI3rvt+fWuRTAAq2VTU3tzw9YvOGzl8aJeK/Mx4dd6DjzxfXtU7dhqaIJ9rHz241yUXfrw04hPx/+7707rt7TZMFeI4lamoz9PVdz546z33t7a1ERG/rSnwFJ88ZmgqIL8bGQAMERmLRICoBAyANmjKx4t6vArqJgTw4ucX9/3hr0++XFFZGbs4CGx7W9OBe4268JNnMos/Bx+6+EHE1tbWm3/8aw2yRceqakjBtV/95QuymYyIWGNmzlnw+79PK6+sYsdEiKBkw6i81++fnfOF6+6Y/tp887amYEcwdEBNmagyghJZi4YQLYFBQEJDStSB4exla6BnB0O7AwF83HPZ8lXX33J3Te++xbhIiCCCkvv2Ny82xr51J8kHLX4Q8fZ7HlixoQnJsCvaAFua6z5z1nGTx+/hHJOh9vaO7/3sIZuuEkVfvcCgAFpwLltRvb4p/uaP7v/xbx7K5/PeFLwpAUS1vKxs4tABXMhbQ1EQIhlBUARFRYNImGfOoZ21ZnN7Rwf24GDoLk8Af0riOL70yhtzMRljQCEwVLdt81VfPn/smJFdSvw888L0Pz05vbyyquCKgJjraJ04ardPf/xUEfEL3+958OGlGxpsGPlQkKg65/dAknMOyEBU+eDTs7/8nTsXL1/lx/68MZvrJc0+o4dGKIG1DkHQL0UiNEYRRYFFyARrmvOL1m4EAH1nUaaEAF3z+qe7f/7gtFeXVFRWsWNrTEtL0xEHTfjcBZ/w08+7iPipq2+44Y5f2nQmdg7BEGIK4yv+57wwDEXUGDNn4ZIHH3+xrLKKmVWVVazBgMjTHAFUoRg7my5fvKXty7fc+9tHnkJQekOQ1KeQJ40e1q8iUlAhEkLfEeAbhkWBABWgQ2l2qU0eEwLsquJn+crV3//JfTW9+rnYWWMMkiu2f+WL57FIF6n59SNsv3P7veu2thgK8oWiNabY0XTBmceNGzPKMfvtNXf84g8xRlLa5Cugys4XNACICgACIELRxWDCOCz70UP/uPx796zdsLlzApzuUEGq2rdXzbjd+wEwWUJDSAAIIsiqvm3eiZAN5q3b4pzrgZsBdnkClEop4/hr37zVSQBoAKhzuANu3rLdD4790EMczGKInnj6xT89NaO8uqY9n7NEhY7WPYbUnl8SP4iI997/x0VrtqczZcyMWjrr/vgbQkBSUQA/2I1i4Vg1LK+etmzzxTff9denny8V/XeaAr/la+KwwSGyNQR+YpaCgvrKIEsGkGwQrq5rWb91O/TUwrhdmAClQQ+33zP91aXl5VXMDAgC4FgrKvtcef0PH3nsKWvtO4mdv693PxFur6u//vs/y5ZXCYsCqrAW275x0QVRGHrFoqr1DY3iigQSWKOgfn2BP7ioYAnAT/kEKG38BSi6ok1l2jF9632PXvn9ezZu3UZEoqUddwAwYdjgFCr4kjhEBUJEIEAAFAVQY0xzgeevXg/QQxtkzHXXXbfrSv9Zr83/0pW3VtX0KzgGBAAkQ6yAZJTsH//6eGNDw0H7TQ6CwC9C/eCFrq+9+8pVN7+2dH15RYUIB8bUbdv86TOPPXPqccxijF/QCofsP6VXRXrewiUd+ThKpVlUVQ0aKDV7IYAa8ucXFVCxc/ulYlRWsXpr/Ysz5/avrhiyWz8fCCLEskz0/JwlWzpYyfgiESqNjVNDfmEqMrsUxEdOHtczw6G7KgF8neOXr7hxzcbmKF3mQBWNAAogl4RCkM1WTZ+94PkXp+8xcvfdBvRTBP1gVx55F/z+hx754S/+2KtPX8cMgO1traMG1Xz/+suN8QF93KHax44adtBeY9evW7dm/aYgFRkiREBCVRAVg0REAooIqkgGiQiQgIwopNKZgtIr85c01NePGjwgk045kcAG6zZvXbypTmyooBa9CgJCPzkXFSAwVGxrOXrP0elU9B/13yQE+DCvfyJavGT5jT/4ZaaiJmZgEQTtPE8KgAoai2Sz5dvqWx/66xNcLOy390Qy5gOLinobtW79pv/5+o3pbLUoiYIlyLc23HXLFbsP2k31n1Yy+oq3mqrK4w/fL2Nh3sKl+aIEfvsvIAIq+TZHUAAkQl/ohggEBlERmchEmVUb62bMW1SdTQ3ZrR8AqLgXF65wNvIKqqR6EcR7EwiGqNDRNmFgn8H9anvg7Ohd0gfwfu0L02e1FRwgEklgMAh8bEMJvFeJhJgvxmhDDCtu+NH9p533pfkLlxhjRPUD8Ar8rIfrvvuTjtjYIKUIlqh++5YvnnfqlEkT3rQyzxCJKACde8ZH7rzuoj0GVbU21VtDSCVOI2rnZhdQUL8ZGxS1ZBKxo+AKNlrV4m584NEf3v/nxuaWySOH9a9IG2FVVARE71MAESoqgipoXmlWKRiaSKBdhABE9Ie/PDFz3opMtlwESlOdEb1qQARDSoCqoCJONZutXLdx++/++Igl3W/KJER8X02BF/e//fNjP//Dk+U1fQqxCyx2tLdMGDngtuu/RkT0Ftuo/d4WFqnt3evEw/dHzs9fuNSJhGGknX9LSKAqAAYJO60BlLrg0akyAAapJRu2Tp+3aLfaqo5YFm2sozBUUEIQ8Dm3ktdLSMaQFNqP22tcEFjtYRmBXTgKVCw4glKXq48bGn8+DBjjPwyGUAAJwbk4SpebVM21N9971vlfXrNuvV+a/X4ESUXUGFq7bsP373mwvLqWRQ0Rglot3HTlJVH07zuSffFzGIZfPO/M26783KCqqL25ISBfsFCSeRaAdgz9UQVAFRVRBCWFXOwkTK9v5et/8+isVRujwIKKNwG+Pto/NkNIqGCjzS35tVu2Qc8rjNuFCZBJRwCAoIbAO4uiIOrfRPWpT0QNLRhCBIw5FsXetYP+MW3R8Wd+8cE/POzvYeb3WA6pqqpce+tdzR2gQKCaSUXtzY2Xff6c8WNHv8O2BCJSBWaZMnHcT2/6xsmHTmxv3IYcd8okAFUQAQUVUWFh9lcACPi4JztRMkUM1m1vFscWvDkEQEDy17+qghMApGaH81atTwiwK2HkiMHGqx4iJAviL9WSDUcE9a4eEKIvi0cALTpX3atPnlMXX3nb5750zbZt240h5vfMFPi61F8+8OfnZyxOZyudc2EQtLe1HDJljwvPOYNF6B3v4EAEY0hEKsrLrr7kwhsv/WRNStpaGgNLfqKJKACr9ZF9Vc8EVRXvMIgyC4umrI2LRXIcoPp6CCcCCKYzLqwqasNXV238F788IUAXhdcP++49MZM2hGiMFVUnneKg834EVUOgIAoKoKWgR4DCgsZW9x7w5ydfOfWcix77+7M+GM//tWfsSzOWLl91049+kyqrip2z1gi7yLhrLvs8GfMuylJ9sF9Ejjxo33tu+Orx+45ubdgKwtYYKJVLCIKQtwUiwixOSUFBnWNVBQULGBeLEagBQYWAjEVAnw0DUIAgiJZsbqhrbOppw4J2SSfYJ3f79O41f97CZas3RalsMXY7Mpnio4P4T1cpKAiANYhIoIqAopLJlLUX+U9//fvWLZsO3HdyFEXMjPgul+f6DKyI+9yl3161tdWEISCkUlHd1o1XXXTuYQft965XMPmgFouUZTJHHrDX4Nqq+YuWtrR3BFGkpRqgzoJmLG0R8P6tRe8mI3auTwqsdQpIhgC9T4zeEyDK5TrGDage0r/vu5jIkliAD4cGV3z1c9mAOc4bQlTFkgcJ5Atn/NlH9IE/BGBRdsKsiBjaQBSMibIVfX764JMnnvWF6TNe9Z2T7y5I6gP/P7znvhdmLymvrCrGsTDXb9t61IETzjvr5P++LtWUTIEed9j+P/32lw/bc2hbYx2okEEQBmUQFRYRQRUQIa8BVYEFRC0i5wtSLFpS9VuEvTegwKoCwmTmr9kEPSwhvKtmgr0R6N271/Ah/R95/ClFY0yICmhK75+IIiAhqqjjEhdUQUStoY621vbWlriQ6+hoNzYoL6/cWtf8+z8/znF+vyl7mv88X+Z3tMyZv+jiK75bXtmn4BwhokplpD/93tUVFeXvycF63RRks0cdOKVvdWbm3IW5vIuiFAsgkc8pY6cVE1UBAMVSIRFozGyDAMhIqYNed9gMIorz7cfvPc52gQLyhADv6DQwy6iRw8aPGfr3vz/XkY+jTFqEvQLwu6DFv+8IAOATqdaYYq752MP2vPgzHz3rlCP6961avmJlrhCns1kTpp95adYrr8wev8fwvrV9fCXpOzm1vuLUxe6CS67Z0lAwYUpY0lHY3rz9xis+v/+UST4t8J5ZbUT/HccMH3Lo3uM2bFi3cct2G6WAUFV2dMn4c+3djlL9HCIixsypVCRACiDqJweAApIx7W2t+w8b0Lu60jevJQTo8gKOkJmHD9v9mMP3m/3qa6tXb8hmylRR1df8IGunDwAogEFg860NX/3Cx2689tLxY0eOHDHkiEP2O3jfiY89+Ux7jhFNtrxi7ca6h/7yRHk2NXni2HeYL/O+720//sVvH36hunff2MWBDVqaGk88bPIVX/7ce3v6/8UU1FRVHH/ovikjry1cXGRIRVHMDkAR0CBhqaoasGQFEAGYFZFsGDKA8YccAQGITLFYGFiRnjBscM8pCtq1CeCDJMzSp3fNR089tpBre/W1Bao2iiLHTFSqKPbvpTWmmM9PGb/7D268QkSZRRUcu93698umw4efeD6TLYuLsQlCwPCxp1548aVpkyeO6dO7F7O8zUgVf/pnz1l46TU/qKiujZ0jQ3Ec96kMf377dWXZTGfq6n147Yi+iH/CmBF7jR6ybPnKjdsaUpm0r/snICJ0ItrpHWFnPUUhjsPAkiHfYUAIxldbIFmXO3qvsdhjGmS6Q9DXB8ujKLr2iot/9qOr+9YEddu3GL8mSJQAQABEA2M62ttPOPpgVVAVa40xZI0VkaMOO6C6uqwYMyCKiACWV9fOmLfm1HO+9Ps/PloKkr5Zvqw05SqXu/y675swS4QirKLtzfXfvvyz/fvV+ilA7+P712kKJowZ+ZPrLvnYkZPyTfUax5aIhZ1zvhfGqzRUJFUUDVRyrW0hlCIFosDeOwrshvrmHjU5vZtkPUqV8cyHH7L/Y7+/8+xTD6nfui6faw+MVfFlMgqiIFyWTXvP8PUIKaK1NjAWUY0hQvILi7IVNUUtu+TK2y6+7FuNjU2+a/FfjoUfQ33Dbf+3aNWmMJ0tFOMwsI11Wz8+9dCTTzjq/RA/bxUgEpFUKnXppz9+8yXn9M1gR3OzJaMCoGr8kF0tNZSBAimQ47bmjtC3CqPPKYMl05h3C0vDghILsKv5xMYYFqmqqrz95qvvv/uGgbXZ5ub6KAh8AZkokw2efn5GZ5UBi0gcO0J8dc6ihoa2KIhYSqqZkJxjh1RW0/93j7z8kY9d9NyLrxhjdu4v85HNR5989qf3P1Je2atQKBpjXCG/e//Kb11xkariB6gjSleAyCH7Trr7fy85fp+Rzds3ojgCUhFUEFEWYVYDQAqRj4rmiyEBgloCi1hkKYKduXxNzwmG7vI+wJtGSER05PAhZ558dHNT/cxX5xkTmSBw7NLp9KIlywcP6DVh3GhfCGSMWbt+42XX3NZeQEU/J5OQEAUAwRhg5mxZRVt74a+PPd3S3LTvXhOCMHCORZQMNTQ0XnDxNTGmFVBVrYHmxi133nj5pAljRdV8sGUFPvrJIpl0+vD9Jvevzs5ftKQtVwhTKVFBQNXOqBgSgBJCPnZl6QjIsPqBQgAILtd2xMRR6ahH9Md0NwKUzgEhM2cy6WOPPGjkkH4vTZ9R19CSzWRFIAyjvz3x3Oo1a1V4w8bNv//LY1d9+8ebtrdH6QwL+wJJxFLdJBERgYAg2SBIvzJ7/jPPvThp/Kh+fft4/lx29a0zFq7JZCvi2KVSQVPDtnNOO+qSz3+KmT+scSw7BUl3P2LfCfX121as3mCCiMioqkECQgAlnytQiB2nMylWACIFNNbmOzom795vQO+antAf052XxXpTYAxt3LT5qm/d8cSzr5ZX9SYyQNrQUKeuaBGLDsorq6wNoZQ0KIXPBdQ3kLOwMSgCzFqWTbe3NqcD99lPnrb/lD3/8tgzv/3rc1F5dT5fMIYAeEBV8Mj9d1ZWVnQFCcEi3gQ99uzLdz/09/oc2HSGGawhRVUAJAOI7c6VVVVE5WVtTohMYEk6Ws/bd+T5xx/2fnvwCQE+kHPQeRn/+oE/3XzHr4oShFE2dnEpOSAgyr44wtcLEYKfSKUKqiUmGAQWYIXAWuBCY2NDGBAFYba8mh0raBjatqbtv/7htUcedkAXWUIDnRk6Qty0Zdttv3jopUUbMhVVflgSdgo9QCwAVPepcUFYVCBEcfG+fVPfOf8M0wNSwt1QAr2pd6gKkybuccTBe782+7XVazYEqUzsNHbOz5tyXh3jzpcBqqoho+AHjfiZE+ir+cvKyqNUmQ1TxZhVNQiC5qaGc0874vMXfPxDFD9vqgZ9kLSyvOzoA/eKSBYsWR6zGhsSYUCoqqKiorlCXFGeiZUAwRiTa2s9ZPTgirJst3cDuj8BXj8HzLW1vU8/+ZiOjuYZM+cB2jAMdyzPApBSmzmAH7fgc0MKaBAE1ffPIiEqsQg7YVVEJCLQeFBt5iffvSZKRT4w3wUDA0S055jh+4wdumLl6vVb6lKpFIs6xyBKRC52TqS8IlsUCawt5AtDqstGDerf7d2AHkGAHaZARIIgOOKQ/SePH/7KKzM3b9mWzZaJH4qGhAqmNFUCjQFRYAEF9X2X/i5EAClllUoVZ2EY5Nvq77jhsnFjRnXZhpLOAkHp06vm+IP31mJu2fKVRScmCAAQVQ1iR6ForUmlwlhARCqMHDR+VLcPh/aw9p/OfNkRhx3w6EM/PmvqQc31m1AkFVgEtKY0pcqisggLAiD7+SGKRISAoKhSqixgEWOobvvmc08/5qjDDur6u9eJSESDIPjC2afc/JVPjeid7mhusr5RSCCN2FTXiIWCFWesXbmloa29o9vvj+lBFmCnICkxSzaT+chxRwwf0n/GjNlNLa3ZbJmwAKohEtBSRozQ+IIi3zyIICIIpf8RUVxoH9w3+9MfXB8EgQ+Mdv2XrwAi0r+297EH711ob12wbJUiBWEIoKiaKxSry7JkTTGfH7tb7/7dPRjaQxekGeNNgZx+8nGPPXTn6cfv39q41SAYMjELAhGQTxj7tG9pqFRp5KYqIIMQSntL3S3XfeW9Kvf/gDjQWTqRTqW+fMFHv3PxJ/plqaOlyQBEBuN8vr2tvTyKmMzyDZtLX5BYgG5qCpCZK8rLTzz2sN1qq6dNn9lRcNmyrGNR6Jyc5rvKABAIARh8caWmI7tl4+qv/c/Znzr7jA+s5uc9NgWqojpkt/7HHDCppbFu8YrVAhiFYa7oyssy6VQEce6QCaO7d5s89vA1sVDq5VUiWrZi1RXX3z5jzsrqPrVFp0UXgwKIxs4BYGgoduxUiCAdBps3rD7t+AN+edetqkBkdl2NsCNr8fRLM374wMMNBUrX9HbGDh5Ya4pt137ihEF9a7txl3DPtQA734U+SNqnd68zTjqaix2zZr/GTsIoFcdFFlEBAwCKxppUFIgrbtm87qMfOeSe22+wNsCuF/d8F6ZAFYbvPvDwKRPWr1+/YfM2MGGskAlpt8rMsN36dWM3ILEAb3IXvvra/Jtvv/fZl+fFSkEYGRMYIj+D0BU6evdKffH8M7/w6bOhMzbaPV6+L51Qlfv/+tSvH3+5UcORQ3Y7fOyAz5x8TDeel5gQ4F/kUGm4AwA88dTzf3rkqSXLVzc2tSpARUXFkIH9Dzt471M/clSf3r20NFwQu9fL9wNIYcHSFTf//I+LtjSdcMDEr519UmV5WXdNCScEeDtTAADMrrGxiUWymUxZWVnnB7kb18l4U5DL5f7v94+8+OqCr37qzAMmT+iuhXEJAd76HLAAwM7hHT+hbZeI9//XV0DpuL88e86q1WvPPn3qru7qJAT4b1TB6/5ij3rhqkCExWLRWttdg6EJARK8I1PQXZEQIEGPBiWPIEFCgAQJEgIkSJAQIEGChAAJEiQESJAgIUCCBAkBEiRICJAgQUKABAkSAiRIkBAgQYKEAAkSJARIkCAhQIIECQESJEgIkCBBQoAECRICJEiQECBBgoQACRIkBEiQICFAggQJARIkSAiQIEFCgAQJEgIkSJAQIEGChAAJEiQESJAgIUCCBAkBEiRICJAgQUKABAkSAiRIkBAgQYKEAAkSJARIkOA9wP8HcCAszHa/27gAAAAASUVORK5CYII=" alt="Star POS" className="app-brand-logo" onerror="if(!this._fb){this._fb=1;this.src='icon-192.png';}else{this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';}" />
        <div className="app-logo-fallback" style={{display: 'none', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%'}}>
          <svg className="i"><use href="#i-store"/></svg>
        </div>
      </div>
      <h1>Star POS</h1>
      <p data-i18n="lic_tagline">نظام متكامل لإدارة المبيعات والمخزون والصيانة والديون</p>
    </div>
    <div className="lic-card">
      <p id="licStatusDesc" className="lic-desc"></p>

      <div id="licActiveBox" className="lic-active" style={{display: 'none'}}><svg className="i"><use href="#i-shield"/></svg><span id="licActiveTxt"></span></div>

      <div id="licStepReq">
        <div className="lic-step"><span className="lic-n">1</span><span data-i18n="lic_step1">اطلب كود التفعيل من المطوّر</span></div>
        <button className="lic-link" id="btnLicWaBuy"><svg className="i f"><use href="#i-wa"/></svg><span data-i18n="lic_wa_buy">للاشتراك أو التجديد: تواصل مع المطوّر</span></button>
        <p className="lic-hint" data-i18n="lic_wa_hint">سيتم فتح واتساب برسالة جاهزة تتضمن كود جهازك تلقائياً.</p>
      </div>

      <div className="lic-step" style={{marginTop: '14px'}}><span className="lic-n">2</span><span data-i18n="lic_step2">أدخل كود التفعيل</span></div>
      <label className="lic-lbl" data-i18n="lbl_dev_code">كود هذا الجهاز</label>
      <div style={{display: 'flex', gap: '6px'}}>
        <input id="myHwId" readOnly className="lic-mono" style={{color: 'var(--pri)'}} />
        <button className="qb" id="btnCopyHw" style={{width: '44px', padding: '0'}} title="Copy"><svg className="i"><use href="#i-clipboard"/></svg></button>
      </div>
      <label className="lic-lbl" data-i18n="lbl_act_code">كود التفعيل</label>
      <input id="inLicKey" className="lic-mono" data-i18n-ph="ph_act_code" placeholder="XXXXX-XXXXX-XXXXX-..." autoComplete="off" autocapitalize="characters" spellcheck="false" maxLength="140" style={{fontSize: '11.5px'}} />
      <button className="add" id="btnActivateApp" style={{marginTop: '12px'}}><svg className="i"><use href="#i-key"/></svg><span data-i18n="btn_activate">تفعيل</span></button>
    </div>
    <p className="lic-foot">© 2026 Hasan E Sulaiman · <span id="licFootVer">v1.0</span></p>
  </div>
</div>

<button type="button" id="sideToggleBtn" aria-label="Toggle Sidebar" title="إخفاء / إظهار القائمة (Ctrl+B)"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></button>
<div className="main-header-bar">
  <div className="header-brand">
    <button type="button" id="nativeBackBtn" className="hdr-back-btn" aria-label="Back" title="رجوع" style={{display: 'none'}}>
      <svg className="i"><use href="#i-chev"/></svg>
    </button>
    <img id="topShopLogo" className="header-logo" alt="Logo" />
    <h1 id="appTitle"><span id="shopDisplayTitle">Star POS</span></h1>
  </div>
  <div className="hdr-actions">
    <button type="button" id="nN" className="hdr-notif-btn" aria-label="Notifications" title="الإشعارات">
      <span className="nbadge-wrap"><svg className="i"><use href="#i-bell"/></svg><span id="notifBadge" className="notif-badge" style={{display: 'none'}}>0</span></span>
    </button>
  </div>
</div>

{/* نافذة إغلاق وجرد الصندوق اليومي */}
<div id="registerModal" style={{display: 'none', position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.6)', zIndex: '99999', alignItems: 'center', justifyContent: 'center', padding: '16px', backdropFilter: 'blur(4px)'}}>
  <div className="card" style={{maxWidth: '440px', width: '100%', margin: '0', position: 'relative'}}>
    <button id="btnCloseRegisterModal" className="del" style={{position: 'absolute', top: '10px', left: '10px', fontSize: '20px'}}><svg className="i"><use href="#i-x"/></svg></button>
    <h2 style={{color: 'var(--pri)', marginBottom: '10px'}}><svg className="i"><use href="#i-cash"/></svg><span data-i18n="h2_reg_close">إغلاق وجرد الصندوق وتصفير الوردية</span></h2>
    <p className="hint" style={{marginTop: '0'}} data-i18n="desc_reg_close">عند الإغلاق، يتم أرشفة جرد الوردية وتصفير المبيعات والأرباح الظاهرة بالواجهة لبدء يوم/وردية جديدة من الصفر.</p>
    
    <div style={{background: 'var(--bg)', border: '1px solid var(--line)', borderRadius: '10px', padding: '10px', margin: '10px 0', fontSize: '14px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0'}}><span data-i18n="reg_sales_total">إجمالي المبيعات النقدية:</span><b id="regSalesVal">0</b></div>
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0'}}><span data-i18n="reg_mnt_total">إيراد الصيانة المقبوض:</span><b id="regMntVal">0</b></div>
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0'}}><span data-i18n="reg_returns_total">إجمالي المرتجعات:</span><b id="regReturnsVal" className="bad">0</b></div>
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0'}}><span data-i18n="reg_expenses_total">إجمالي المصاريف:</span><b id="regExpVal" className="bad">0</b></div>
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0'}}><span data-i18n="reg_new_debts">ديون جديدة (غير مقبوضة):</span><b id="regDnVal" className="bad">0</b></div>
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0'}}><span data-i18n="reg_collected_debts">ديون محصّلة:</span><b id="regDpVal" className="ok">0</b></div>
      <hr style={{border: '0', borderTop: '1px solid var(--line)', margin: '6px 0'}} />
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: '16px'}}><span data-i18n="reg_net_cash">الصافي المفترض بالصندوق:</span><b id="regNetCashVal" className="ok" style={{fontSize: '18px'}}>0</b></div>
    </div>

    <label data-i18n="lbl_actual_cash">المبلغ الفعلي الموجود بالصندوق (العد اليدوي):</label>
    <input id="actualCashInput" type="number" inputMode="decimal" placeholder="أدخل المبلغ الموجود بالدرج..." />
    <div id="cashDiffBox" style={{fontSize: '13px', marginTop: '6px', fontWeight: '600'}}></div>

    <button className="add warn" id="btnSaveRegisterClose" style={{marginTop: '14px'}}><svg className="i"><use href="#i-lock"/></svg><span data-i18n="btn_save_register">تأكيد الإغلاق وتصفير العمليات لليوم الجديد</span></button>
  </div>
</div>

<div className="card" id="wkBar" style={{display: 'none', padding: '8px 12px', borderColor: 'var(--bad)', justifyContent: 'space-between', alignItems: 'center', gap: '8px'}}>
  <b id="wkTxt" style={{fontSize: '13px'}} data-i18n="wk_active"><svg className="i"><use href="#i-lock"/></svg> وضع العامل مفعّل</b>
  <button className="qb" id="wkExit" style={{width: 'auto', padding: '0 12px', fontSize: '13px'}}><svg className="i"><use href="#i-unlock"/></svg><span data-i18n="wk_unlock">فك التقييد</span></button>
</div>
<button type="button" id="bkRemindBar" style={{display: 'none'}}>
  <span style={{display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0'}}><svg className="i"><use href="#i-alert"/></svg><span id="bkRemindTxt">تنبيه: مرّ أكثر من 7 أيام دون نسخة احتياطية — اضغط هنا لإنشاء نسخة احتياطية الآن</span></span>
  <span className="bk-rem-btn" id="bkRemindAct">نسخ الآن</span>
</button>

<div className="tabs" id="navTabs">
  <button id="nH" className="on"><svg className="i"><use href="#i-home"/></svg><span data-i18n="tab_home">الرئيسية</span></button>
  <button id="nS"><svg className="i"><use href="#i-receipt"/></svg><span data-i18n="tab_cash">الكاشير</span></button>
  <button id="nM"><svg className="i"><use href="#i-wrench"/></svg><span data-i18n="tab_mnt">الصيانة</span></button>
  <button id="nD"><svg className="i"><use href="#i-wallet"/></svg><span data-i18n="tab_debt">الديون</span></button>
  <button id="nI"><svg className="i"><use href="#i-package"/></svg><span data-i18n="tab_inv">المخزون</span></button>
  <button id="nR"><svg className="i"><use href="#i-chart"/></svg><span data-i18n="tab_rep">التقارير</span></button>
  <button id="nB"><svg className="i"><use href="#i-gear"/></svg><span data-i18n="tab_set">الإعدادات</span></button>
</div>

{/* الشاشة الرئيسية */}
<div id="vHome" className="home-grid">
  <button type="button" className="home-tile t-nS" data-go="nS">
    <span className="home-ic"><svg className="i"><use href="#i-receipt"/></svg></span>
    <b data-i18n="tab_sales">المبيعات</b>
    <span className="hero-row" id="hSalesRow"><span data-i18n="h_today">مبيعات اليوم:</span><strong id="hSales">0</strong><em id="hTrend" dir="ltr" className="hero-trend" style={{display: 'none'}}></em></span>
    <span className="hero-spark" id="hSpark" aria-hidden="true" style={{display: 'none'}}></span>
    <span className="hero-foot"><small id="hSalesInfo"></small><span className="hero-new" data-i18n="h_new">إحصائيات اليوم</span></span>
  </button>
  <button type="button" className="home-tile t-new" data-go="nS" data-inv="1">
    <span className="home-ic"><svg className="i"><use href="#i-cart"/></svg></span>
    <b data-i18n="tab_cash">الكاشير</b>
    <small data-i18n="tile_new_s">بيع · مرتجع · مصروف</small>
  </button>
  <button type="button" className="home-tile t-nM" data-go="nM">
    <span className="home-ic"><svg className="i"><use href="#i-wrench"/></svg></span>
    <b data-i18n="tab_mnt">الصيانة</b>
    <small id="hMnt"></small>
  </button>
  <button type="button" className="home-tile t-nD" data-go="nD">
    <span className="home-ic"><svg className="i"><use href="#i-wallet"/></svg></span>
    <b data-i18n="tab_debt">الديون</b>
    <small id="hDebt"></small>
  </button>
  <button type="button" className="home-tile t-nI" data-go="nI">
    <span className="home-ic"><svg className="i"><use href="#i-package"/></svg></span>
    <b data-i18n="tab_inv">المخزون</b>
    <small id="hInv"></small>
  </button>
  <button type="button" className="home-tile t-nR" data-go="nR">
    <span className="home-ic"><svg className="i"><use href="#i-chart"/></svg></span>
    <b data-i18n="tab_rep">التقارير</b>
    <small data-i18n="home_r">الأرباح والإحصائيات</small>
  </button>
  <button type="button" className="home-tile t-nB" data-go="nB">
    <span className="home-ic"><svg className="i"><use href="#i-gear"/></svg></span>
    <b data-i18n="tab_set">الإعدادات</b>
    <small data-i18n="home_b">المحل والنسخ الاحتياطي</small>
  </button>
</div>

{/* 1. شاشة المبيعات */}
<div id="vSales" style={{display: 'none'}}>
<div className="card" id="dayCard"><h2 data-i18n="h2_day_stats">إحصائيات اليوم</h2><label style={{marginTop: '0'}} data-i18n="lbl_date">التاريخ</label><input type="date" id="day" /></div>

<div className="grid" id="salesStats" style={{marginBottom: '12px'}}>
  <div className="stat"><small data-i18n="st_sales_v">قيمة المبيعات</small><b id="sSales">0</b></div>
  <div className="stat"><small data-i18n="st_mnt_v">قيمة الصيانة</small><b id="sMntV">0</b></div>
  <div className="stat prf"><small data-i18n="st_s_prof_today">ربح المبيعات اليوم</small><b id="sNet">0</b></div>
  <div className="stat prf"><small data-i18n="st_mnt_today">ربح الصيانة اليوم</small><b id="sMnt">0</b></div>
  <div className="stat net prf"><small data-i18n="st_tot_today">الربح الكلي (مبيعات + صيانة)</small><b id="sTot">0</b></div>
  <div style={{display: 'none'}} aria-hidden="true"><b id="sCost">0</b><b id="sGross">0</b><b id="sExp">0</b><b id="sRet">0</b><b id="sDmg">0</b></div>
</div>

<div className="card" id="saleCard">
  <div className="tabs">
    <button id="tSale" className="on" data-i18n="btn_sale_tab">+ عملية بيع</button>
    <button id="tExp" data-i18n="btn_exp_tab">+ مصروف</button>
    <button id="tRet"><svg className="i"><use href="#i-undo"/></svg><span data-i18n="btn_ret_tab">مرتجع</span></button>
  </div>

  <div className="barcode-feat" style={{background: 'color-mix(in srgb,var(--pri) 7%,transparent)', border: '1px dashed var(--pri)', borderRadius: '10px', padding: '10px', marginBottom: '12px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <label style={{margin: '0', fontWeight: 'bold', color: 'var(--pri)'}}><svg className="i"><use href="#i-scan"/></svg><span data-i18n="lbl_scan_barcode">مسح باركود المنتج (Barcode Scanner)</span></label>
      <small id="barStatus" style={{fontWeight: '600', fontSize: '12px', color: 'var(--ok)'}}></small>
    </div>
    <input id="saleBarcode" data-i18n-ph="ph_scan_barcode" placeholder="اضغط هنا أو مرر الماسح الضوئي (قارئ الباركود)..." autoComplete="off" style={{marginTop: '6px', background: 'var(--card)'}} />
  </div>

  {/* هيكل البيع الاحترافي: الخطوة 1: اختيار الفئة أولاً (مثال: إكسسوار) */}
  <div id="catWrap">
    <label style={{marginTop: '0', fontWeight: 'bold', color: 'var(--pri)'}} data-i18n="lbl_step1_cat">1. اختر الفئة أولاً (لتصفية الأصناف):</label>
    <select id="cat" style={{borderColor: 'var(--pri)', fontWeight: '600'}}></select>

    {/* الخطوة 2: عرض الأصناف التابعة لهذه الفئة فقط */}
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px'}}>
      <label style={{margin: '0', fontWeight: 'bold'}} data-i18n="lbl_step2_item">2. اختر الصنف التابع للفئة:</label>
      <span id="stockBadge" style={{display: 'none'}} className="stock-badge"></span>
    </div>
    <input id="itemFind" data-i18n-ph="ph_item_find" placeholder="🔍 بحث سريع: اكتب أول حرف من اسم الصنف..." autoComplete="off" style={{marginTop: '3px', marginBottom: '6px'}} /><select id="stockSel" style={{marginTop: '3px'}}></select>
    
    <div id="stockInfoBox" style={{display: 'none'}} className="stock-avail-box">
      <span data-i18n="lbl_stock_avail">الكمية المتوفرة بالمخزون:</span>
      <b id="stockCountTxt" style={{fontSize: '15px'}}>0</b>
    </div>

    <label style={{marginTop: '8px'}} data-i18n="lbl_name_desc">اسم / تفصيل البيع:</label>
    <input id="name" data-i18n-ph="ph_name_desc" placeholder="اسم الصنف أو وصف الخدمة" />
  </div>

  <div id="retWrap" style={{display: 'none'}}>
    <label data-i18n="lbl_ret_type">نوع المرتجع</label>
    <select id="kind">
      <option value="back" data-i18n="ret_back">مرتجع — يعود للمخزون</option>
      <option value="dmg" data-i18n="ret_dmg">تالف — لا يعود للمخزون</option>
    </select>
    <label data-i18n="lbl_ret_inv">رقم الفاتورة الأصلية (إلزامي) *</label>
    <input id="retInv" type="number" inputMode="numeric" min="1" autoComplete="off" required />
    <p className="hint" data-i18n="hint_ret_inv" style={{margin: '4px 0 8px'}}>أدخل رقم الفاتورة التي بيعت بها القطعة: يتحقق البرنامج من وجود الصنف فيها، ثم يسجّل المرتجع بتاريخ الفاتورة ويُخصم من إيراداتها وأرباحها في ذلك اليوم، ويخرج المبلغ من صندوق اليوم فقط.</p>
    <label data-i18n="lbl_invoice_note">السبب / ملاحظة (اختياري)</label>
    <input id="inote" />
  </div>

  <div className="row" id="saleRow">
    <div><label data-i18n="lbl_price">سعر البيع</label><input id="price" type="number" inputMode="decimal" min="0" /></div>
    <div className="prf"><label data-i18n="lbl_cost_price">سعر الشراء</label><input id="cost" type="number" inputMode="decimal" min="0" /></div>
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <label data-i18n="lbl_qty">الكمية</label>
        <small id="qtyStockHint" style={{color: 'var(--mut)', fontSize: '11px'}}></small>
      </div>
      <input id="qty" type="number" inputMode="numeric" min="1" value="1" />
    </div>
  </div>

  <div id="expRow" style={{display: 'none'}}>
    <label data-i18n="lbl_amt">المبلغ</label>
    <input id="amt" type="number" inputMode="decimal" min="0" />
    <label style={{marginTop: '8px'}} data-i18n="lbl_exp_reason">سبب المصروف</label>
    <input id="expReason" data-i18n-ph="ph_exp_reason" placeholder="مثال: فاتورة كهرباء، أجرة نقل، شراء أدوات..." autoComplete="off" />
    <p className="hint" data-i18n="hint_exp_monthly" style={{margin: '6px 0 0'}}>يُخصم المصروف من صافي ربح الشهر ويظهر في التقرير الشهري بتاريخه وسببه، ولا يؤثر على ربح اليوم.</p>
  </div>

  <button className="add" id="addBtn" data-i18n="btn_add">إضافة للفاتورة +</button>
</div>

<div className="card" id="cartCard" style={{display: 'none', borderColor: 'var(--pri)'}}>
  <h2><span><svg className="i"><use href="#i-cart"/></svg><span data-i18n="h2_cart">الفاتورة الحالية</span></span> <span id="cartCount" style={{color: 'var(--mut)', fontWeight: '400'}}></span></h2>
  <div id="invBar"><div id="invTabs"></div><button className="mi-ibtn" id="miNew" title="فاتورة جديدة / New invoice">+</button></div>
  <div id="cartList"></div>
  <div className="cart-total cart-grand"><span data-i18n="lbl_cart_total">الإجمالي</span><b id="cartTotal">0</b></div>
  <div className="cart-total" id="cartTotalSecRow" style={{display: 'none'}}><span data-i18n="lbl_cart_sec">بالعملة الثانوية</span><b id="cartTotalSec" style={{color: 'var(--pri)'}}>0</b></div>
  <input id="cartCust" data-i18n-ph="ph_cust" placeholder="اسم العميل (اختياري)" style={{marginTop: '6px'}} />
  <label className="chk" style={{marginTop: '10px', marginBottom: '0'}}><input type="checkbox" id="cartDebt" /><span data-i18n="lbl_on_debt">بيع بالدين / دفع جزئي</span></label>
  <div id="cartDebtBox" style={{display: 'none', border: '1px dashed var(--line)', borderRadius: '10px', padding: '0 10px 10px', marginTop: '8px'}}>
    <label data-i18n="lbl_d_phone">رقم الهاتف (للتذكير عبر واتساب)</label>
    <input id="cartPhone" type="tel" inputMode="tel" />
    <label data-i18n="lbl_paid_now">المبلغ المدفوع الآن (اتركه 0 إن كان كامل المبلغ دين)</label>
    <input id="cartPaid" type="number" inputMode="decimal" min="0" value="0" />
    <div id="cartPaidSecWrap" style={{display: 'none'}}><label id="cartPaidSecL"></label><input id="cartPaidSec" type="number" inputMode="decimal" min="0" value="0" /></div>
    <div className="cart-total" style={{marginTop: '8px'}}><span data-i18n="lbl_remain_debt">المتبقي دين على الزبون</span><b id="cartRemain" className="bad">0</b></div>
    <div className="cart-total" id="cartRemainSecRow" style={{display: 'none', marginTop: '2px'}}><span id="cartRemainSecL"></span><b id="cartRemainSec" className="bad">0</b></div>
    <p className="hint" id="cartProfNote" style={{margin: '0 0 4px'}}></p>
    <p className="hint" style={{margin: '0'}} data-i18n="hint_debt_name">اسم الزبون مطلوب عند تسجيل دين.</p>
  </div>
  <div className="btn2">
    <button className="add" id="cartDone" data-i18n="btn_cart_done">إتمام البيع </button>
    <button className="add sec" id="cartClear" data-i18n="btn_cart_clear">إفراغ</button>
  </div>
</div>

<div className="card" id="opsCard"><h2 data-i18n="h2_today_ops">عمليات اليوم (الوردية الحالية)</h2><p id="saleMsg"></p><div id="list"></div></div>
<div className="card prf" id="histCard"><h2 data-i18n="h2_last7">آخر 7 أيام</h2><div className="scroll"><table id="hist"></table></div><p className="hint" id="histHint" style={{margin: '8px 0 0'}}></p></div>
</div>

{/* 2. شاشة المخزون */}
{/* شاشة الديون */}
<div id="vDebt" style={{display: 'none'}}>
  <div className="grid" style={{marginBottom: '12px'}}>
    <div className="stat net"><small data-i18n="st_d_total">إجمالي الديون المستحقة</small><b id="dTotal" className="bad">0</b></div>
    <div className="stat"><small data-i18n="st_d_cust">عدد الزبائن المدينين</small><b id="dCount">0</b></div>
    <div className="stat"><small data-i18n="st_d_sales">ديون المبيعات</small><b id="dSalesT">0</b></div>
    <div className="stat"><small data-i18n="st_d_mnt">ديون الصيانة</small><b id="dMntT">0</b></div>
    <div className="stat" id="dDeferBox" style={{gridColumn: 'span 2'}}><small data-i18n="st_d_defer">ربح مؤجل (يُحتسب عند تجاوز رأس المال)</small><b id="dDefer">0</b></div>
  </div>
  <div className="card">
    <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
      <select id="dFilter">
        <option value="all" data-i18n="opt_d_all">كل الديون</option>
        <option value="sale" data-i18n="opt_d_sale">ديون المبيعات</option>
        <option value="mnt" data-i18n="opt_d_mnt">ديون الصيانة</option>
      </select>
      <input id="dSearch" data-i18n-ph="ph_d_search" placeholder="بحث: اسم أو رقم" />
    </div>
    <label className="chk" style={{marginBottom: '0'}}><input type="checkbox" id="dShowPaid" /><span data-i18n="lbl_d_showpaid">إظهار الديون المسددة</span></label>
    <button className="add sec" id="dNew" style={{marginTop: '8px'}}><svg className="i"><use href="#i-wallet"/></svg><span data-i18n="btn_d_new">تسجيل دين يدوي (دين سابق)</span></button>
  </div>
  <p id="dMsg"></p>
  <div id="dList"></div>
</div>

{/* نافذة تسجيل دفعة */}
<div id="dPayDlg" style={{display: 'none', position: 'fixed', top: '0', right: '0', bottom: '0', left: '0', background: 'rgba(0,0,0,.5)', zIndex: '50', alignItems: 'center', justifyContent: 'center', padding: '16px'}}>
  <div className="card" style={{width: '100%', maxWidth: '420px', margin: '0'}}>
    <h2 id="dPayT"></h2>
    <p className="hint" id="dPayInfo" style={{marginTop: '0'}}></p>
    <label data-i18n="lbl_d_payamt">المبلغ المدفوع الآن</label>
    <input id="dPayAmt" type="number" inputMode="decimal" min="0" />
    <div id="dPaySecWrap" style={{display: 'none'}}><label id="dPaySecL"></label><input id="dPaySec" type="number" inputMode="decimal" min="0" />
      <label className="chk" id="dPayRndW" style={{display: 'none'}}><input type="checkbox" id="dPayRnd" /><span id="dPayRndT"></span></label></div>
    <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
      <button className="add" id="dPayOk" style={{marginTop: '8px'}} data-i18n="btn_d_payok">تسجيل الدفعة</button>
      <button className="add sec" id="dPayNo" style={{marginTop: '8px'}} data-i18n="btn_cancel">إلغاء</button>
    </div>
  </div>
</div>

{/* نافذة دين يدوي */}
<div id="dNewDlg" style={{display: 'none', position: 'fixed', top: '0', right: '0', bottom: '0', left: '0', background: 'rgba(0,0,0,.5)', zIndex: '50', alignItems: 'center', justifyContent: 'center', padding: '16px'}}>
  <div className="card" style={{width: '100%', maxWidth: '420px', margin: '0', maxHeight: '92vh', overflow: 'auto'}}>
    <h2><svg className="i"><use href="#i-wallet"/></svg><span data-i18n="btn_d_new">تسجيل دين يدوي (دين سابق)</span></h2>
    <label data-i18n="lbl_d_name">اسم الزبون</label><input id="dnName" />
    <label data-i18n="lbl_d_phone">رقم الهاتف (للتذكير عبر واتساب)</label><input id="dnPhone" type="tel" inputMode="tel" />
    <label data-i18n="lbl_d_kind">نوع الدين</label>
    <select id="dnKind"><option value="sale" data-i18n="opt_d_sale">ديون المبيعات</option><option value="mnt" data-i18n="opt_d_mnt">ديون الصيانة</option></select>
    <label data-i18n="lbl_d_amt">قيمة الدين</label><input id="dnAmt" type="number" inputMode="decimal" min="0" />
    <label data-i18n="lbl_d_note">ملاحظة (اختياري)</label><input id="dnNote" />
    <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
      <button className="add" id="dnOk" style={{marginTop: '8px'}} data-i18n="btn_d_save">حفظ</button>
      <button className="add sec" id="dnNo" style={{marginTop: '8px'}} data-i18n="btn_cancel">إلغاء</button>
    </div>
  </div>
</div>

<div id="vInv" style={{display: 'none'}}>
<div className="grid" style={{marginBottom: '12px'}}>
  <div className="stat net prf"><small data-i18n="st_cap">إجمالي رأس المال (سعر الجملة × الكمية)</small><b id="iCap">0</b></div>
  <div className="stat prf"><small data-i18n="st_cap_parts">رأس مال قطع الغيار (الصيانة)</small><b id="iCapP">0</b></div>
  <div className="stat prf"><small data-i18n="st_cap_rest">رأس مال باقي المخزون</small><b id="iCapR">0</b></div>
  <div className="stat prf"><small data-i18n="st_cash_cap">رأس المال النقدي (المبيعات والصيانة)</small><b id="iCashCap" className="ok">0</b><small id="iCashCapSub" style={{marginTop: '3px', marginBottom: '0', fontSize: '10.5px'}}></small></div>
  <div className="stat prf"><small data-i18n="st_stuck_cap">رأس مال عالق بالديون</small><b id="iStuckCap">0</b><small id="iStuckCapSub" style={{marginTop: '3px', marginBottom: '0', fontSize: '10.5px'}}></small></div>
  <div className="stat prf"><small data-i18n="st_val">قيمة البيع المتوقعة (مفرق)</small><b id="iVal">0</b></div>
  <div className="stat prf"><small data-i18n="st_prof">الربح المتوقع</small><b id="iProf" className="ok">0</b></div>
  <div className="stat"><small data-i18n="st_cnt">عدد القطع</small><b id="iCnt">0</b></div>
  <div className="stat"><small data-i18n="st_kinds">عدد الأصناف</small><b id="iKinds">0</b></div>
</div>
<div className="card" id="iAddCard"><h2 data-i18n="h2_add_stock">إضافة قطع للمخزون</h2>
  <label style={{marginTop: '0'}} data-i18n="lbl_item_name">اسم القطعة</label>
  <input id="iname" data-i18n-ph="ph_item_name" placeholder="مثال: شاحن أنكر" />
  <label data-i18n="lbl_cat">الفئة</label><select id="icat"></select>
  <div className="row">
    <div><label data-i18n="lbl_qty">الكمية</label><input id="iqty" type="number" inputMode="numeric" min="0" value="1" /></div>
    <div><label data-i18n="lbl_whole">سعر الجملة</label><input id="iwhole" type="number" inputMode="decimal" min="0" /></div>
    <div><label data-i18n="lbl_retail">سعر المفرق</label><input id="iretail" type="number" inputMode="decimal" min="0" /></div>
  </div>
  <label data-i18n="lbl_min">الحد الأدنى للتنبيه (اختياري)</label>
  <input id="imin" type="number" inputMode="numeric" min="0" placeholder="2" />
  <div className="barcode-feat" style={{marginTop: '8px'}}>
    <label style={{marginTop: '0'}} data-i18n="lbl_barcode">رمز الباركود (امسحه بالماسح أو اكتبه يدوياً)</label>
    <input id="ibarcode" placeholder="مثال: 628100123456" autoComplete="off" />
  </div>
  <button className="add" id="iAdd" data-i18n="btn_add_stock">إضافة للمخزون</button>
  <p className="hint" data-i18n="hint_stock_add">إذا كانت القطعة موجودة بنفس الاسم والفئة، تُضاف الكمية وتتحدّث الأسعار.</p>
</div>
<div className="card"><h2 data-i18n="h2_curr_stock">المخزون الحالي</h2><input id="iSearch" type="search" placeholder="🔍 بحث بالاسم أو الباركود… / Search name or barcode" autoComplete="off" style={{marginBottom: '8px'}} /><div id="iList"></div></div>
<div className="card prf"><h2><span><svg className="i"><use href="#i-trash"/></svg><span data-i18n="h2_dmg">التالف (خارج المخزون ورأس المال)</span></span> <span id="dTot" className="bad"></span></h2><div id="dList"></div></div>
</div>

{/* 3. شاشة التقارير والإحصائيات والتحليل المدمجة */}
<div id="vRep" style={{display: 'none'}}>
<div className="tabs" id="repSubTabs">
  <button type="button" data-sub="rep" className="on"><svg className="i"><use href="#i-clipboard"/></svg><span data-i18n="sub_rep">التقارير</span></button>
  <button type="button" data-sub="stat"><svg className="i"><use href="#i-trend"/></svg><span data-i18n="sub_stat">الإحصائيات</span></button>
  <button type="button" data-sub="ai"><svg className="i"><use href="#i-bolt"/></svg><span data-i18n="sub_ai">التحليل</span></button>
</div>

<div id="vRepBody">
<div className="card">
  <div className="fld2">
    <div>
      <label style={{marginTop: '0'}} htmlFor="sSel" data-i18n="lbl_audit_sec">نوع الجرد</label>
      <select id="sSel">
        <option value="g" data-i18n="sec_g">جرد عام للمحل</option>
        <option value="s" data-i18n="sec_s">جرد المبيعات</option>
        <option value="m" data-i18n="sec_m">جرد الصيانة</option>
      </select>
    </div>
    <div>
      <label style={{marginTop: '0'}} htmlFor="pSel" data-i18n="lbl_audit_per">الفترة</label>
      <select id="pSel">
        <option value="d" data-i18n="btn_p_d">يومي</option>
        <option value="w" data-i18n="btn_p_w">أسبوعي</option>
        <option value="m" selected data-i18n="btn_p_m">شهري</option>
        <option value="y" data-i18n="btn_p_y">سنوي</option>
      </select>
    </div>
  </div>
  <div style={{marginTop: '8px'}}>
    <label style={{marginTop: '0'}} htmlFor="rday" data-i18n="lbl_ref_date">التاريخ المرجعي (الفترة تُحسب حوله)</label>
    <input type="date" id="rday" />
    <p className="hint" id="rRange"></p>
  </div>
</div>

<div className="grid" id="rGrid" style={{marginBottom: '12px'}}></div>
<div className="card" id="rSplitCard" style={{display: 'none'}}><h2 id="rSplitT"></h2><div className="scroll"><table id="rSplitTbl"></table></div></div>
<div className="card" id="rExpCard" style={{display: 'none'}}><h2 id="rExpT"></h2><p className="hint" id="rExpHint" style={{margin: '0 0 8px'}}></p><div className="scroll"><table id="rExpTbl"></table></div></div>

<details className="sg" id="rCatCard">
  <summary><span className="ic"><svg className="i"><use href="#i-clipboard"/></svg></span><div><span data-i18n="h2_by_cat">حسب الفئة</span></div></summary>
  <div className="sg-body" style={{paddingTop: '10px'}}><div className="scroll"><table id="rCat"></table></div></div>
</details>

<details className="sg" id="rTopCard">
  <summary><span className="ic"><svg className="i"><use href="#i-package"/></svg></span><div><span data-i18n="h2_top_sel">الأكثر مبيعاً</span></div></summary>
  <div className="sg-body" style={{paddingTop: '10px'}}><div id="rTop"></div></div>
</details>

<details className="sg" id="rRetCard" style={{display: 'none'}}>
  <summary><span className="ic"><svg className="i"><use href="#i-undo"/></svg></span><div><span id="rRetT">المرتجعات</span></div></summary>
  <div className="sg-body" style={{paddingTop: '10px'}}><div className="scroll"><table id="rRetTbl"></table></div></div>
</details>

<details className="sg" id="rMntCard" style={{display: 'none'}}>
  <summary><span className="ic"><svg className="i"><use href="#i-wrench"/></svg></span><div><span data-i18n="h2_mnt_detail">تفصيل أوامر الصيانة المسلّمة</span></div></summary>
  <div className="sg-body" style={{paddingTop: '10px'}}>
    <div className="scroll"><table id="rMntTbl"></table></div>
    <h2 style={{marginTop: '14px'}} data-i18n="h2_parts_used">القطع المستخدمة من المخزون</h2>
    <div className="scroll"><table id="rPartsTbl"></table></div>
  </div>
</details>

<details className="sg" id="rBreakCard">
  <summary><span className="ic"><svg className="i"><use href="#i-calendar"/></svg></span><div><span data-i18n="h2_breakdown">التفصيل</span></div></summary>
  <div className="sg-body" style={{paddingTop: '10px'}}><div className="scroll"><table id="rBreak"></table></div><p className="hint" id="rBreakHint" style={{margin: '8px 0 0'}}></p></div>
</details>

<details className="sg" id="rStockCard">
  <summary><span className="ic"><svg className="i"><use href="#i-package"/></svg></span><div><span id="rStockTitle" data-i18n="h2_stock_audit">جرد المخزون الحالي</span></div></summary>
  <div className="sg-body" style={{paddingTop: '10px'}}>
    <div className="grid">
      <div className="stat"><small data-i18n="st_r_cap">رأس المال (جملة)</small><b id="rCap">0</b></div>
      <div className="stat"><small data-i18n="st_r_val">قيمة المفرق</small><b id="rVal">0</b></div>
      <div className="stat"><small data-i18n="st_cnt">عدد القطع</small><b id="rCnt">0</b></div>
      <div className="stat"><small data-i18n="st_r_low">قاربت على النفاد (≤ 2)</small><b id="rLowN" className="bad">0</b></div>
    </div>
    <div id="rLow" style={{marginTop: '8px'}}></div>
  </div>
</details>

<details className="sg" id="invArchCard">
  <summary><span className="ic"><svg className="i"><use href="#i-search"/></svg></span><div><span data-i18n="h2_inv_arch">أرشيف الفواتير</span></div></summary>
  <div className="sg-body" style={{paddingTop: '10px'}}>
    <input type="text" id="invFind" autoComplete="off" enterkeyhint="search" />
    <div id="invArchList" style={{marginTop: '8px'}}></div>
  </div>
</details>

<details className="sg" id="regArchCard">
  <summary><span className="ic"><svg className="i"><use href="#i-archive"/></svg></span><div><span data-i18n="h2_reg_archive">أرشيف إغلاقات الصندوق</span></div></summary>
  <div className="sg-body" style={{paddingTop: '10px'}}>
    <input type="text" id="regFind" autoComplete="off" style={{marginBottom: '6px'}} />
    <div id="regArchiveList"></div>
  </div>
</details>
</div>

{/* قسم الإحصائيات والرسوم البيانية */}
<div id="vStat" style={{display: 'none'}}>
<div className="card">
  <label style={{marginTop: '0'}} htmlFor="stYear" data-i18n="lbl_stat_year">السنة</label>
  <select id="stYear"></select>
  <p className="hint" id="stHint"></p>
</div>
<div className="grid" id="stGrid" style={{marginBottom: '12px'}}></div>
<div className="card prf" id="stMonCard"><h2><svg className="i"><use href="#i-trend"/></svg> <span data-i18n="h2_stat_mon">الأرباح الشهرية</span></h2>
  <div className="chart-wrap" id="stMonChart"></div><p className="chart-det" id="stMonDet"></p></div>
<div className="card prf" id="stYrCard"><h2><svg className="i"><use href="#i-chart"/></svg> <span data-i18n="h2_stat_yr">الأرباح السنوية</span></h2>
  <div className="chart-wrap" id="stYrChart"></div><p className="chart-det" id="stYrDet"></p></div>
<div className="card" id="stTopCard"><h2><svg className="i"><use href="#i-package"/></svg> <span data-i18n="h2_stat_top">أكثر القطع مبيعاً</span></h2>
  <div className="tabs" id="stTopTabs">
    <button data-t="m" className="on" data-i18n="st_top_m">هذا الشهر</button>
    <button data-t="y" data-i18n="st_top_y">السنة المختارة</button>
    <button data-t="a" data-i18n="st_top_a">كل الفترات</button>
  </div>
  <div id="stTop"></div>
</div>
</div>

{/* قسم التحليل الذكي */}
<div id="vAI" style={{display: 'none'}}>
<div className="card">
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px'}}>
    <div><label style={{marginTop: '0'}} data-i18n="ai_period">فترة التحليل</label>
      <select id="aiPer"><option value="30">آخر 30 يوماً</option><option value="90" selected>آخر 90 يوماً</option><option value="180">آخر 180 يوماً</option><option value="365">آخر سنة</option><option value="0">كل الفترات</option></select></div>
    <div><label style={{marginTop: '0'}} data-i18n="ai_dead_th">اعتبر المادة راكدة بعد</label>
      <select id="aiDead"><option value="0" selected data-i18n="ai_auto">تلقائي حسب الفئة</option><option value="60">60 يوماً</option><option value="90">90 يوماً</option><option value="120">120 يوماً</option><option value="180">180 يوماً</option></select></div>
  </div>
  <p className="hint" id="aiRange"></p>
</div>
<div className="card" id="aiVerdict"></div>
<div className="card"><h2><svg className="i"><use href="#i-bolt"/></svg> <span data-i18n="ai_now">ماذا أفعل الآن</span></h2><div id="aiNow"></div></div>
<div className="card"><h2><svg className="i"><use href="#i-package"/></svg> <span data-i18n="ai_types">حسب نوع المنتج (آخر 90 يوماً)</span></h2><div id="aiTypes"></div></div>
<div className="grid" id="aiKpi" style={{marginBottom: '12px'}}></div>
<div className="card"><h2><svg className="i"><use href="#i-bolt"/></svg> <span data-i18n="ai_tips">نصائح مبنية على أرقامك</span></h2><div id="aiTips"></div></div>
<div className="card"><h2><svg className="i"><use href="#i-search"/></svg> <span data-i18n="ai_radar">رادار المواد الراكدة</span></h2>
  <div className="grid" id="aiRadarKpi" style={{marginBottom: '8px'}}></div>
  <div className="tabs" id="aiRadarTabs">
    <button data-r="all" className="on" data-i18n="ai_f_all">الكل</button>
    <button data-r="dead" data-i18n="ai_f_dead">راكد</button>
    <button data-r="slow" data-i18n="ai_f_slow">بطيء</button>
    <button data-r="low" data-i18n="ai_f_low">قارب النفاد</button>
  </div>
  <div id="aiRadarList"></div>
</div>
<div className="card"><h2><svg className="i"><use href="#i-package"/></svg> <span data-i18n="ai_top">الأكثر ربحاً في الفترة</span></h2><div id="aiTop"></div></div>
<div className="card prf"><h2><svg className="i"><use href="#i-trend"/></svg> <span data-i18n="ai_ret">الأفضل لرأس مالك</span></h2><div id="aiRet"></div></div>
<div className="card prf"><h2><svg className="i"><use href="#i-trend"/></svg> <span data-i18n="ai_mon">صافي الربح — آخر 12 شهراً</span></h2><div className="chart-wrap" id="aiMon"></div></div>
<div className="card"><h2><svg className="i"><use href="#i-share"/></svg> <span data-i18n="ai_export">تصدير للتحليل بالذكاء الاصطناعي</span></h2>
  <p className="hint" data-i18n="ai_export_hint">يُنشأ ملف نصي يحتوي التعليمات والبيانات جاهزاً للذكاء الاصطناعي (ChatGPT أو Claude أو Gemini): أرفقه في المحادثة بدل نسخ البيانات ولصقها. لا يتضمن أسماء الزبائن ولا أرقام هواتفهم.</p>
  <button className="add" id="aiShareBtn" style={{marginTop: '6px'}}><svg className="i"><use href="#i-share"/></svg> <span data-i18n="ai_share">مشاركة للذكاء الاصطناعي (ملف نصي)</span></button>
  <p className="hint" id="aiMsg" style={{display: 'none', color: 'var(--ok)', fontWeight: '700'}}></p>
</div>
</div>
</div>

<div id="vMnt" style={{display: 'none'}}>
<div className="tabs" id="mTabs" style={{marginBottom: '12px'}}>
  <button type="button" data-t="dev" className="on" data-i18n="w_tab_dev">الأجهزة</button>
  <button type="button" data-t="war" data-i18n="w_tab_war">الضمان</button>
</div>
<div id="mDevices">
<div className="grid" style={{marginBottom: '12px'}}>
  <div className="stat"><small data-i18n="st_m_work">قيد العمل</small><b id="mWork">0</b></div>
  <div className="stat"><small data-i18n="st_m_ready">جاهزة للتسليم</small><b id="mReady" className="ok">0</b></div>
  <div className="stat net"><small data-i18n="st_m_due">مستحق عند تسليم الأجهزة الجاهزة</small><b id="mDue">0</b></div>
  <div className="stat"><small data-i18n="m_rev">إيراد الصيانة (اليوم)</small><b id="mRev">0</b></div>
  <div className="stat prf"><small data-i18n="m_pcost">تكلفة القطع (اليوم)</small><b id="mPCost">0</b></div>
  <div className="stat net prf"><small data-i18n="m_prof">ربح الصيانة (اليوم)</small><b id="mProf">0</b></div>
</div>
<div className="card">
  <button className="add" id="mNew" style={{marginTop: '0'}} data-i18n="btn_m_new">+ استلام جهاز جديد</button>
  <div id="mForm" style={{display: 'none'}}>
    <div id="mWarnW"></div>
    <label data-i18n="lbl_m_name">اسم العميل</label><input id="mName" />
    <label data-i18n="lbl_m_phone">رقم الهاتف</label><input id="mPhone" type="tel" inputMode="tel" data-i18n-ph="ph_m_phone" placeholder="مثال: 70123456 أو 03123456" />
    <label data-i18n="lbl_m_dev">الجهاز (الموديل)</label><input id="mDev" data-i18n-ph="ph_m_dev" placeholder="مثال: Samsung A12" />
    <label data-i18n="lbl_m_imei">IMEI / الرقم التسلسلي (اختياري)</label><input id="mImei" />
    <label data-i18n="lbl_m_issue">وصف العطل</label><textarea id="mIssue" rows="2"></textarea>
    <label data-i18n="lbl_m_acc">ملحقات مستلمة (اختياري)</label><input id="mAcc" placeholder="شريحة، غطاء، شاحن..." />
    <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
      <div><label data-i18n="lbl_m_price">السعر المتفق عليه</label><input id="mPrice" type="number" inputMode="decimal" min="0" /></div>
      <div><label data-i18n="lbl_m_dep">العربون المدفوع</label><input id="mDep" type="number" inputMode="decimal" min="0" /></div>
    </div>
    <button className="add" id="mSave" data-i18n="btn_m_save">استلام الجهاز</button>
    <button className="add sec" id="mCancel" data-i18n="btn_cancel">إلغاء</button>
    <p className="hint" data-i18n="hint_m_dep">العربون لا يدخل في المبيعات اليومية، وإنما يُحتسب مع السعر النهائي في يوم التسليم.</p>
  </div>
</div>
<div className="card">
  <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
    <select id="mFilter">
      <option value="act" data-i18n="opt_m_act">النشطة</option>
      <option value="all" data-i18n="opt_m_all">الكل</option>
      <option value="received" data-i18n="opt_m_rec">مستلم</option>
      <option value="working" data-i18n="opt_m_wrk">قيد الإصلاح</option>
      <option value="ready" data-i18n="opt_m_rdy">جاهز للتسليم</option>
      <option value="delivered" data-i18n="opt_m_del">مُسلَّم</option>
      <option value="unrep" data-i18n="opt_m_unr">غير قابل للإصلاح</option>
    </select>
    <input id="mSearch" data-i18n-ph="ph_m_search" placeholder="بحث: اسم، هاتف، جهاز" />
  </div>
  <p className="hint" id="mMsg" style={{fontSize: '14px'}}></p>
  <div id="mList"></div>
</div>
</div>
<div id="mWarr" style={{display: 'none'}}>
  <div className="card">
    <input id="wSearch" data-i18n-ph="w_search" placeholder="بحث: اسم، هاتف، جهاز، IMEI، رقم الإيصال" />
    <div className="tabs" id="wFilter" style={{marginTop: '8px'}}>
      <button type="button" data-f="on" className="on" data-i18n="w_on">السارية</button>
      <button type="button" data-f="off" data-i18n="w_off">المنتهية</button>
      <button type="button" data-f="all" data-i18n="opt_m_all">الكل</button>
    </div>
    <div id="wList"></div>
  </div>
</div>
</div>

<div id="payDlg" style={{display: 'none', position: 'fixed', top: '0', right: '0', bottom: '0', left: '0', background: 'rgba(0,0,0,.5)', zIndex: '70', alignItems: 'center', justifyContent: 'center', padding: '16px'}}>
  <div className="card" style={{width: '100%', maxWidth: '420px', margin: '0'}}>
    <h2 id="payT"></h2>
    <p className="hint" id="payTot" style={{fontWeight: '700', marginTop: '0'}}></p>
    <label id="payUL"></label><input id="payUsd" type="number" inputMode="decimal" min="0" step="any" />
    <label id="paySL"></label><input id="paySec" type="number" inputMode="decimal" min="0" step="any" />
    <p className="hint" id="payDiff" style={{fontWeight: '700'}}></p>
    <button className="add" id="payOk" style={{marginTop: '6px'}}></button>
    <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
      <button className="add sec" id="payNo" style={{marginTop: '6px'}}></button>
      <button className="add sec" id="payX" style={{marginTop: '6px'}}></button>
    </div>
  </div>
</div>
<div id="mDlg" style={{display: 'none', position: 'fixed', top: '0', right: '0', bottom: '0', left: '0', background: 'rgba(0,0,0,.5)', zIndex: '50', alignItems: 'center', justifyContent: 'center', padding: '16px'}}>
  <div className="card" style={{width: '100%', maxWidth: '420px', margin: '0'}}>
    <h2 id="mDT"></h2>
    <label data-i18n="lbl_m_fp">السعر النهائي (شامل العربون)</label><input id="mFP" type="number" inputMode="decimal" min="0" />
    <label data-i18n="lbl_m_pc">تكلفة القطع المستخدمة</label><input id="mPC" type="number" inputMode="decimal" min="0" />
    <label data-i18n="lbl_m_pay">المبلغ المقبوض الآن</label><input id="mPay" type="number" inputMode="decimal" min="0" />
    <label data-i18n="w_dur">مدة الكفالة</label><select id="mWD"></select>
    <input id="mWDc" type="number" inputMode="numeric" min="1" data-i18n-ph="w_custom_ph" placeholder="عدد الأيام" style={{display: 'none', marginTop: '6px'}} />
    <label data-i18n="w_terms">شروط الكفالة</label><textarea id="mWT" rows="2"></textarea>
    <p className="hint" id="mDP" style={{marginBottom: '0'}}></p>
    <p className="hint" id="mDS"></p>
    <p className="hint" id="mDS2" style={{color: 'var(--pri)', fontWeight: '700', marginTop: '0'}}></p>
    <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
      <button className="add" id="mDOk" style={{marginTop: '6px'}} data-i18n="btn_m_confirm_del">تأكيد التسليم</button>
      <button className="add sec" id="mDNo" style={{marginTop: '6px'}} data-i18n="btn_cancel">إلغاء</button>
    </div>
  </div>
</div>

{/* 5. شاشة وضع العامل */}
<div id="vWk" style={{display: 'none'}}>
<div className="card"><h2><svg className="i"><use href="#i-lock"/></svg><span data-i18n="wk_title">وضع العامل</span></h2>
  <p className="hint" style={{marginTop: '0'}} data-i18n="wk_desc">عند التفعيل يبقى للعامل: تسجيل البيع، واستلام أجهزة الصيانة وتغيير حالتها وتسليمها. وتُخفى النسخ الاحتياطي والتفعيل وضبط المصنع دائماً، ولا يفك التقييد إلا كود المالك.</p>
  <div id="wkNoPin">
    <label data-i18n="lbl_wk_p1">أنشئ كود المالك (4 خانات على الأقل)</label><input id="wkP1" type="password" inputMode="numeric" autoComplete="off" />
    <label data-i18n="lbl_wk_p2">أعد كتابة الكود</label><input id="wkP2" type="password" inputMode="numeric" autoComplete="off" />
    <button className="add" id="wkSavePin" data-i18n="btn_wk_save_pin">حفظ الكود</button>
  </div>
  <div id="wkHasPin" style={{display: 'none'}}>
    <h2 style={{marginTop: '4px'}} data-i18n="wk_perms_title">صلاحيات إضافية للعامل (اختيارية)</h2>
    <label className="chk"><input type="checkbox" id="pRet" /> <span data-i18n="perm_ret">تسجيل المرتجعات والتالف</span></label>
    <label className="chk"><input type="checkbox" id="pExp" /> <span data-i18n="perm_exp">تسجيل المصاريف</span></label>
    <label className="chk"><input type="checkbox" id="pDel" /> <span data-i18n="perm_del">حذف عمليات البيع وطلبات الصيانة</span></label>
    <label className="chk"><input type="checkbox" id="pStk" /> <span data-i18n="perm_stk">تعديل المخزون (إضافة وتعديل الكميات والحذف)</span></label>
    <label className="chk"><input type="checkbox" id="pPrf" /> <span data-i18n="perm_prf">رؤية الأرباح والتكلفة وسعر الجملة ورأس المال</span></label>
    <label className="chk"><input type="checkbox" id="pRep" /> <span data-i18n="perm_rep">فتح تبويب الجرد والتقارير</span></label>
    <label className="chk"><input type="checkbox" id="pReg" /> <span data-i18n="perm_reg">إغلاق وجرد الصندوق اليومي</span></label>
    <button className="add dng" id="wkOn"><svg className="i"><use href="#i-lock"/></svg><span data-i18n="btn_wk_on">تفعيل وضع العامل الآن</span></button>
    <details style={{marginTop: '12px'}}><summary style={{cursor: 'pointer', fontSize: '14px'}} data-i18n="sum_wk_chg">تغيير كود المالك</summary>
      <label data-i18n="lbl_wk_old">الكود الحالي</label><input id="wkOldP" type="password" inputMode="numeric" autoComplete="off" />
      <label data-i18n="lbl_wk_new">الكود الجديد</label><input id="wkNewP" type="password" inputMode="numeric" autoComplete="off" />
      <button className="add sec" id="wkChg" data-i18n="btn_wk_chg">تغيير الكود</button>
    </details>
  </div>
  <p id="wkMsg" style={{fontSize: '14px', margin: '10px 0 0'}}></p>
</div>
<button className="add sec" id="wkBack" data-i18n="btn_back">رجوع</button>
</div>
<div id="mPartsDlg" style={{display: 'none', position: 'fixed', top: '0', right: '0', bottom: '0', left: '0', background: 'rgba(0,0,0,.5)', zIndex: '55', alignItems: 'center', justifyContent: 'center', padding: '16px'}}>
  <div className="card" style={{width: '100%', maxWidth: '420px', margin: '0', maxHeight: '90vh', overflow: 'auto'}}>
    <h2 id="mPT"></h2>
    <label style={{marginTop: '0'}} data-i18n="lbl_part_item">اختر قطعة الغيار</label><input id="mPFind" data-i18n-ph="ph_part_find" placeholder="ابحث عن قطعة غيار..." autoComplete="off" style={{marginBottom: '6px'}} /><select id="mPSel"></select><p className="hint" data-i18n="hint_parts_only">تظهر هنا قطع الغيار فقط (فئة «قطع غيار» في المخزون).</p>
    <label data-i18n="lbl_qty">الكمية</label><input id="mPQty" type="number" inputMode="numeric" min="1" value="1" />
    <button className="add" id="mPAdd" data-i18n="parts_add">إضافة القطعة للجهاز</button>
    <div id="mPList" style={{marginTop: '10px'}}></div>
    <button className="add sec" id="mPClose" data-i18n="parts_close">إغلاق</button>
  </div>
</div>
<div id="wkDlg" style={{display: 'none', position: 'fixed', top: '0', right: '0', bottom: '0', left: '0', background: 'rgba(0,0,0,.55)', zIndex: '60', alignItems: 'center', justifyContent: 'center', padding: '16px'}}>
  <div className="card" style={{width: '100%', maxWidth: '380px', margin: '0'}}>
    <h2><svg className="i"><use href="#i-unlock"/></svg><span data-i18n="wk_dlg_title">فك وضع العامل</span></h2>
    <label style={{marginTop: '0'}} data-i18n="lbl_wk_pin">كود المالك</label><input id="wkIn" type="password" inputMode="numeric" autoComplete="off" />
    <p className="hint" id="wkDM" style={{fontSize: '14px'}}></p>
    <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
      <button className="add" id="wkOk" style={{marginTop: '6px'}} data-i18n="btn_wk_unlock_do">فك التقييد</button>
      <button className="add sec" id="wkNo" style={{marginTop: '6px'}} data-i18n="btn_cancel">إلغاء</button>
    </div>
    <details style={{marginTop: '12px'}}><summary style={{cursor: 'pointer', fontSize: '14px'}} data-i18n="sum_wk_forgot">نسيت الكود؟</summary>
      <label data-i18n="lbl_wk_rec">رمز الاسترجاع</label><input id="wkRec" autoComplete="off" style={{direction: 'ltr', textTransform: 'uppercase'}} />
      <button className="add sec" id="wkRecOk" data-i18n="btn_wk_rec_do">استرجاع</button>
    </details>
  </div>
</div>

{/* شاشة الإشعارات */}
<div id="vNotif" style={{display: 'none'}}>
  <div className="card" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap'}}>
    <div>
      <h2 style={{margin: '0'}}><svg className="i"><use href="#i-bell"/></svg><span data-i18n="h2_notifs">الإشعارات والتنبيهات</span></h2>
    </div>
    <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
      <button type="button" className="qb" id="btnClearAllNotifs" style={{display: 'none', width: 'auto', padding: '0 12px', fontSize: '12.5px', color: 'var(--bad)', borderColor: 'color-mix(in srgb,var(--bad) 35%,var(--line))'}} data-i18n="btn_clear_notifs">مسح الكل</button>
    </div>
  </div>
  <div id="notifList"></div>
</div>

{/* 6. شاشة الإعدادات (مجموعات قابلة للطي) */}
<div id="vBak" style={{display: 'none'}}>
<p id="bkMsg" className="hint" style={{fontSize: '14px', margin: '0 0 10px'}}></p>
<div id="setMenu">
<h2 className="set-title" data-i18n="tab_set">الإعدادات</h2>
<div className="set-group" data-i18n="sg_g_general">عام</div>
<button className="mrow" data-sp="shop"><span className="ic"><svg className="i"><use href="#i-store"/></svg></span><span className="mt"><span data-i18n="sg_shop">المحل والفاتورة</span><small data-i18n="sg_shop_d">الاسم واللوغو وبيانات الفاتورة</small></span></button>
<button className="mrow" data-sp="pref"><span className="ic"><svg className="i"><use href="#i-sliders"/></svg></span><span className="mt"><span data-i18n="sg_pref">التفضيلات</span><small data-i18n="sg_pref_d">اللغة والعملة</small></span></button>
<button className="mrow" data-sp="adv"><span className="ic"><svg className="i"><use href="#i-bolt"/></svg></span><span className="mt"><span data-i18n="sg_adv">ميزات متقدمة</span><small data-i18n="sg_adv_d">العملة الثانوية وتفعيل الباركود</small></span></button>
<div className="set-group" data-i18n="sg_g_data">البيانات</div>
<button className="mrow" data-sp="sync"><span className="ic"><svg className="i"><use href="#i-save"/></svg></span><span className="mt"><span data-i18n="sg_sync">النسخ الاحتياطي والمزامنة</span><small data-i18n="sg_sync_d">تصدير واستيراد ملف نسخة مشفّرة بين الأجهزة</small></span></button>
<div className="set-group" data-i18n="sg_g_info">حول</div>
<button className="mrow" data-sp="app"><span className="ic"><svg className="i"><use href="#i-info"/></svg></span><span className="mt"><span data-i18n="sg_app">التطبيق والترخيص</span><small data-i18n="sg_app_d">الإصدار وتفعيل الاشتراك</small></span></button>
<button className="mrow" data-sp="about"><span className="ic"><svg className="i"><use href="#i-user"/></svg></span><span className="mt"><span data-i18n="sg_about">حقوق الملكية والتواصل</span><small data-i18n="sg_about_d">المطوّر والدعم الفني</small></span></button>
<button className="mrow danger" data-sp="danger"><span className="ic"><svg className="i"><use href="#i-trash"/></svg></span><span className="mt"><span style={{color: 'var(--bad)'}} data-i18n="sg_danger">منطقة الخطر</span><small data-i18n="sg_danger_d">ضبط المصنع ومسح البيانات</small></span></button>
</div>
<div className="sp" id="sp-shop" style={{display: 'none'}}><div className="sp-head"><button className="sp-back" aria-label="Back"><svg className="i"><use href="#i-arrow"/></svg></button><h2><span data-i18n="sg_shop">المحل والفاتورة</span></h2></div><div className="card">
    <label data-i18n="lbl_shop_name">اسم المحل / المتجر:</label>
    <input id="inShopName" placeholder="اسم المحل" />
    <div className="fld2">
      <div><label data-i18n="lbl_shop_phone">رقم هاتف المحل:</label>
      <input id="inShopPhone" type="tel" placeholder="رقم الهاتف" /></div>
      <div><label data-i18n="lbl_shop_addr">العنوان (اختياري):</label>
      <input id="inShopAddr" placeholder="عنوان المحل" /></div>
    </div>
    <label data-i18n="lbl_inv_footer">رسالة أسفل الفاتورة:</label>
    <input id="inInvFooter" placeholder="عبارة تظهر أسفل الفاتورة" />
    <label data-i18n="lbl_paper">حجم ورق الطباعة (للطابعة الخارجية):</label>
    <select id="selPaper">
      <option value="80" data-i18n="opt_paper_80">إيصال حراري 80 ملم</option>
      <option value="58" data-i18n="opt_paper_58">إيصال حراري 58 ملم</option>
      <option value="a4" data-i18n="opt_paper_a4">طابعة عادية A4</option>
    </select>
    <label data-i18n="lbl_shop_logo">لوغو المحل (يظهر في الفاتورة):</label>
    <input type="file" id="inShopLogoFile" accept="image/*" />
    <div id="logoPreviewWrap" style={{marginTop: '8px', display: 'none', alignItems: 'center', gap: '10px'}}>
      <img id="logoPreviewImg" style={{width: '50px', height: '50px', borderRadius: '10px', objectFit: 'cover', border: '1px solid var(--line)'}} alt="Logo" />
      <button className="qb" id="btnRemoveLogo" style={{width: 'auto', padding: '0 8px', fontSize: '12px', color: 'var(--bad)'}}>حذف اللوغو <svg className="i"><use href="#i-x"/></svg></button>
    </div>
    <button className="add" id="btnSaveShopProfile" style={{marginTop: '14px'}} data-i18n="btn_save_shop_profile">حفظ بيانات المحل </button></div></div>
<div className="sp" id="sp-adv" style={{display: 'none'}}>
  <div className="sp-head"><button className="sp-back" aria-label="Back"><svg className="i"><use href="#i-arrow"/></svg></button><h2><span data-i18n="sg_adv">ميزات متقدمة</span></h2></div>
  <button className="mrow" data-sp="sec"><span className="ic"><svg className="i"><use href="#i-cash"/></svg></span><span className="mt"><span data-i18n="sg_sec">العملة الثانوية</span><small data-i18n="sg_sec_d">عرض الفاتورة بعملة ثانية وسعر الصرف</small></span></button>
  <div className="sw-row">
    <div className="sw-info">
      <span className="ic"><svg className="i"><use href="#i-scan"/></svg></span>
      <span className="mt"><span data-i18n="lbl_barcode_toggle">تفعيل الباركود</span><small data-i18n="lbl_barcode_toggle_d">إظهار أو إخفاء ميزة مسح الباركود في المبيعات والمخزون</small></span>
    </div>
    <label className="sw" aria-label="Toggle Barcode"><input type="checkbox" id="chkBarcodeOn" /><span className="sw-track"></span></label>
  </div>
</div>
<div className="sp" id="sp-sec" style={{display: 'none'}}><div className="sp-head"><button className="sp-back" data-back="adv" aria-label="Back"><svg className="i"><use href="#i-arrow"/></svg></button><h2><span data-i18n="sg_sec">العملة الثانوية</span></h2></div><div className="card">
    <label className="chk" style={{marginTop: '0'}}><input type="checkbox" id="secOn" /><span data-i18n="lbl_sec_on">تفعيل العملة الثانوية</span></label>
    <label data-i18n="lbl_sec_sym">العملة الثانوية:</label>
    <select id="secSym">
      <option value="ل.س">ليرة سورية (ل.س)</option>
      <option value="ل.ل">ليرة لبنانية (ل.ل)</option>
      <option value="د.ع">دينار عراقي (د.ع)</option>
      <option value="ر.س">ريال سعودي (ر.س)</option>
      <option value="€">يورو (€)</option>
      <option value="$">دولار أمريكي ($)</option>
    </select>
    <label id="secRateLbl" data-i18n="lbl_sec_rate">سعر الصرف: 1 من العملة الرئيسية =</label>
    <input id="secRate" type="number" inputMode="decimal" min="0" step="any" placeholder="140" />
    <p className="hint" id="secEx"></p>
    <label id="secPrintL"></label>
    <select id="secPrint"><option value="both"></option><option value="main"></option><option value="sec"></option></select>
    <p className="hint" data-i18n="desc_sec">غيّر سعر الصرف متى شئت؛ الفواتير الجديدة تُحفظ بسعر اليوم، وتبقى الفواتير القديمة بسعرها وقت البيع.</p>
    <button className="add" id="secSave" style={{marginTop: '10px'}} data-i18n="btn_sec_save">حفظ العملة الثانوية</button></div></div>
<div className="sp" id="sp-pref" style={{display: 'none'}}><div className="sp-head"><button className="sp-back" aria-label="Back"><svg className="i"><use href="#i-arrow"/></svg></button><h2><span data-i18n="sg_pref">التفضيلات</span></h2></div><div className="card">
    <label data-i18n="lbl_lang">لغة واجهة البرنامج:</label>
    <div className="th-modes">
      <button className="lang-btn on" id="btnLangAr">العربية</button>
      <button className="lang-btn" id="btnLangEn">English</button>
    </div>
    <label data-i18n="lbl_curr_symbol">عملة البرنامج (تُطبّق فوراً):</label>
    <select id="selCurrency">
      <option value="$">دولار أمريكي ($)</option>
      <option value="ل.ل">ليرة لبنانية (ل.ل)</option>
      <option value="ل.س">ليرة سورية (ل.س)</option>
      <option value="ر.س">ريال سعودي (ر.س)</option>
      <option value="د.ع">دينار عراقي (د.ع)</option>
      <option value="€">يورو (€)</option>
    </select>
    <p className="hint" data-i18n="desc_currency">اختر العملة قبل بدء التسجيل. تغييرها لاحقاً لا يحوّل المبالغ المسجلة.</p>
    <div className="sg-sub" data-i18n="sg_look">المظهر</div>
    <label data-i18n="lbl_mode">وضع التطبيق:</label>
    <div className="th-modes" id="thModes">
      <button data-m="light"><span data-i18n="mode_light">فاتح</span></button>
      <button data-m="dark"><span data-i18n="mode_dark">داكن</span></button>
      <button data-m="auto"><span data-i18n="mode_auto">تلقائي</span></button>
    </div>
    <label data-i18n="lbl_theme">الثيم (لون التطبيق):</label>
    <div className="th-grid" id="thGrid"></div>
</div></div>
<div className="sp" id="sp-sync" style={{display: 'none'}}><div className="sp-head"><button className="sp-back" aria-label="Back"><svg className="i"><use href="#i-arrow"/></svg></button><h2><span data-i18n="sg_sync">النسخ الاحتياطي والمزامنة</span></h2></div><div className="card">
    <p className="hint" style={{marginTop: '0'}} data-i18n="desc_sync">صدّر ملف نسخة احتياطية مشفّرة لحفظ حساباتك أو مشاركتها بين أجهزتك، ثم استوردها عبر «دمج» أو «استبدال».</p>
    <div className="sg-sub" data-i18n="sg_export">① تصدير نسخة احتياطية مشفّرة</div>
    <button className="add" id="bkSave" style={{marginTop: '6px'}}><svg className="i"><use href="#i-share"/></svg><span data-i18n="btn_save_file">تصدير ومشاركة ملف النسخة المشفّرة</span></button>
    <p id="bkLast" style={{margin: '8px 0 0', fontSize: '12px'}}></p>

    <div className="sg-sub" data-i18n="sg_import">② استيراد نسخة إلى هذا الجهاز</div>
    <label style={{marginTop: '6px'}} data-i18n="lbl_choose_file">اختر ملف النسخة الاحتياطية (.json):</label>
    <input type="file" id="impFile" accept=".json,application/json,text/plain" />
    <p className="hint" id="impFileStatus" style={{margin: '6px 0 0'}}></p>
    <div className="row" style={{gridTemplateColumns: '1fr 1fr', marginTop: '10px'}}>
      <button className="add" id="impMerge" style={{marginTop: '0'}}><svg className="i"><use href="#i-refresh"/></svg><span data-i18n="btn_merge">دمج البيانات (مزامنة)</span></button>
      <button className="add dng" id="impRep" style={{marginTop: '0'}}><svg className="i"><use href="#i-alert"/></svg><span data-i18n="btn_replace">استبدال شامل</span></button>
    </div>
    <p className="hint" data-i18n="hint_merge">«دمج» يجمع العمليات الناقصة دون حذف ما لديك، ويحدث المخزون حسب آخر تعديل.</p></div></div>
<div className="sp" id="sp-app" style={{display: 'none'}}><div className="sp-head"><button className="sp-back" aria-label="Back"><svg className="i"><use href="#i-arrow"/></svg></button><h2><span data-i18n="sg_app">التطبيق والترخيص</span></h2></div><div className="card">
    <div className="kv"><span data-i18n="lbl_app_name">اسم البرنامج:</span><b style={{color: 'var(--pri)'}}>Star POS</b></div>
    <div className="kv"><span data-i18n="lbl_app_ver">رقم الإصدار:</span><b id="appVersionTxt" style={{direction: 'ltr', color: 'var(--ok)'}}>v1.0</b></div>
    <div className="kv"><span data-i18n="lbl_lic_status">حالة الترخيص:</span><b id="val_lic_status_txt" style={{color: 'var(--ok)'}}>نشط </b></div>
    <button className="add sec" id="btnOpenActivateModal" style={{marginTop: '10px'}}><svg className="i"><use href="#i-key"/></svg> إدخال أو تجديد مفتاح التفعيل</button>
    <button className="add sec" id="btnViewPolicy" style={{marginTop: '10px'}}><svg className="i"><use href="#i-shield"/></svg><span data-i18n="pol_view">سياسة الخصوصية وشروط الاستخدام</span></button></div></div>
<div className="sp" id="sp-about" style={{display: 'none'}}><div className="sp-head"><button className="sp-back" aria-label="Back"><svg className="i"><use href="#i-arrow"/></svg></button><h2 data-i18n="sg_about">حقوق الملكية والتواصل</h2></div>
<div className="card">
  <div className="about-head"><div className="about-mark">
    <img src="data:image/png;base64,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" alt="Star POS" className="app-brand-logo" onerror="if(!this._fb){this._fb=1;this.src='icon-192.png';}else{this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';}" />
    <div className="app-logo-fallback" style={{display: 'none', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%'}}>
      <svg className="i"><use href="#i-store"/></svg>
    </div>
  </div><b>Star POS</b><small id="aboutVer" style={{direction: 'ltr', display: 'block'}}>v1.0</small></div>
  <div className="kv"><span data-i18n="lbl_developer">المطوّر</span><b style={{direction: 'ltr'}}>Hasan E Sulaiman</b></div>
  <div className="kv"><span data-i18n="lbl_contact_phone">رقم التواصل</span><b style={{direction: 'ltr'}}>+963 931 498 598</b></div>
  <p className="about-rights" data-i18n="about_rights">© 2026 جميع الحقوق محفوظة للمطوّر. هذا البرنامج ملكية خاصة للمطوّر، ويُمنع نسخه أو توزيعه أو إعادة بيعه أو تعديله دون إذن خطي مسبق.</p>
  <p className="hint" data-i18n="about_hint">للدعم الفني أو تجديد الاشتراك أو طلب تطوير أو تخصيص البرنامج، تواصل مباشرة مع المطوّر.</p>
  <button className="wa-cta" id="btnContactWa"><svg className="i f"><use href="#i-wa"/></svg><span data-i18n="btn_contact_wa">تواصل مع المطوّر عبر واتساب</span></button>
</div></div>
<div className="sp" id="sp-danger" style={{display: 'none'}}><div className="sp-head"><button className="sp-back" aria-label="Back"><svg className="i"><use href="#i-arrow"/></svg></button><h2><span style={{color: 'var(--bad)'}} data-i18n="sg_danger">منطقة الخطر</span></h2></div><div className="card">
    <p className="hint" data-i18n="msg_factory_hint">سيتم مسح كافة المبيعات والمخزون والصيانة نهائياً. يُنصح بحفظ نسخة احتياطية قبل المتابعة.</p>
    <button className="add dng" id="rstBtn" style={{marginTop: '8px'}}><svg className="i"><use href="#i-trash"/></svg><span data-i18n="btn_factory">مسح كافة البيانات (ضبط المصنع)</span></button>
    <div id="rstBox" style={{display: 'none', marginTop: '10px'}}>
      <p style={{margin: '0 0 8px', fontWeight: '600'}} data-i18n="msg_factory_confirm">سيتم مسح كافة المبيعات والمخزون والصيانة نهائياً. هل أنت متأكد؟</p>
      <div className="row" style={{gridTemplateColumns: '1fr 1fr'}}>
        <button className="add dng" id="rstYes" style={{marginTop: '0'}} data-i18n="btn_yes_reset">نعم، امسح كل شيء</button>
        <button className="add sec" id="rstNo" style={{marginTop: '0'}} data-i18n="btn_cancel">إلغاء</button>
      </div>
    </div>
    <p className="hint" id="rstMsg" style={{marginTop: '6px'}}></p></div></div>
</div>

<div className="card" id="licBar" style={{padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px'}}>
  <b id="licBarText" style={{fontSize: '13px', color: 'var(--ok)'}}> مفعل</b>
  <small id="shiftStatusInfo" style={{color: 'var(--mut)', fontSize: '12px'}}></small>
</div>

{/* الشريط السفلي الدائم لزر إغلاق الصندوق ووضع العامل */}
<div id="bottomActionsBar">
  <button id="btnOpenCloseRegister" className="add warn" style={{marginTop: '0'}}><svg className="i"><use href="#i-cash"/></svg><span data-i18n="btn_register_close">إغلاق وجرد الصندوق</span></button>
  <button id="wkOpen" className="add sec" style={{marginTop: '0'}}><svg className="i"><use href="#i-lock"/></svg><span data-i18n="wk_open">وضع العامل</span></button>
</div>
<div id="navExitToast" role="status" aria-live="polite"></div>
    </>
  );
}
