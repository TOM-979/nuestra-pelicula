/* Motor de la película. Sin dependencias: el scroll es la línea de tiempo. */
(() => {
  "use strict";
  const G = window.GUION;
  const $ = (s) => document.querySelector(s);
  const raiz = document.documentElement;
  const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;
  raiz.classList.add("js");
  history.scrollRestoration = "manual";
  scrollTo(0, 0);
  if (calma) raiz.classList.add("calma");

  const lim = (x) => Math.max(0, Math.min(1, x));
  const tramo = (p, a, b) => lim((p - a) / (b - a));
  const suave = (t) => t * t * (3 - 2 * t);
  const crear = (tag, props = {}, ...hijos) => {
    const el = document.createElement(tag);
    Object.assign(el, props);
    el.append(...hijos);
    return el;
  };
  const foto = (f, alt) => crear("img", { src: `media/fotos/${f}.jpg`, alt, loading: "lazy", decoding: "async" });

  /* ---------- Contenido ---------- */
  const chat = $("#chat");
  const pasos = G.chat.map((m) => {
    if (m.tarjeta) return { tarjeta: m.tarjeta };
    const li = crear("li", { className: m.de }, crear("span", { textContent: m.texto }));
    if (m.nota) li.append(crear("small", { textContent: m.nota }));
    chat.append(li);
    return { li };
  });

  const tira = $("#tira");
  G.carrete.forEach((c) => {
    tira.append(crear("li", { className: "cuadro" },
      crear("figure", {}, foto(c.f, c.t)),
      crear("h3", { textContent: c.t }),
      crear("p", { textContent: c.d })));
  });

  const capturas = G.llamada.fotos.map((f, i) => {
    const img = foto(f, `Captura de una de nuestras llamadas, número ${i + 1}`);
    $("#capturas").append(img);
    return img;
  });

  const cintas = [$("#cinta-a"), $("#cinta-b")];
  G.detras.forEach(([f, t], i) => {
    cintas[i % 2].append(crear("figure", {}, foto(f, t), crear("figcaption", { textContent: t })));
  });

  if (calma) cintas.forEach((c, i) => {
    c.tabIndex = 0;
    c.setAttribute("aria-label", `Fila ${i + 1} de fotos`);
  });

  /* Plastilina: un acto por personaje */
  G.plastilina.forEach((a) => {
    const marco = crear("button", { type: "button", className: "amasado" }, ...a.fotos.map((f, i) => {
      const img = foto(f, i ? "" : `${a.t} de plastilina`);
      if (!i) img.classList.add("on");
      return img;
    }));
    marco.setAttribute("aria-label", `Volver a animar: ${a.t}`);
    marco.addEventListener("click", () => animar(marco.parentElement));
    const acto = crear("article", { className: `acto ${a.color}` }, marco, crear("h3", { textContent: a.t }));
    if (a.d) acto.append(crear("p", { textContent: a.d }));
    if (a.cita) acto.append(crear("blockquote", {},
      ...a.cita.map((t) => crear("p", { textContent: t })),
      crear("cite", { textContent: a.autora })));
    $("#actos").append(acto);
  });

  /* Postales */
  const postales = G.postales.map((x) => {
    const li = crear("li", { className: x.h ? "postal ancha" : "postal" }, foto(x.f, x.t), crear("p", { textContent: x.t }));
    $("#mesa").append(li);
    return li;
  });

  /* Sala: pantalla, botón de play y las tomas en una tira de película */
  const video = $("#video");
  const ver = $("#ver");
  const selector = $("#selector");
  const reproducir = () => video.play().catch(() => {});
  const elegir = (toma, boton) => {
    video.controls = false;
    video.poster = $("#pantalla-fondo").src = `media/video/${toma.v}.jpg`;
    video.src = `media/video/${toma.v}.mp4`;
    video.setAttribute("aria-label", `Video: ${toma.t}`);
    ver.setAttribute("aria-label", `Reproducir: ${toma.t}`);
    ver.hidden = false;
    document.body.classList.remove("viendo");
    $("#toma-nombre").textContent = toma.t;
    $("#toma-nota").textContent = toma.d;
    selector.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));
  };
  G.tomas.forEach((t, i) => {
    const b = crear("button", { type: "button" },
      crear("img", { src: `media/video/${t.v}.jpg`, alt: "", loading: "lazy" }),
      crear("span", { textContent: t.t }));
    b.addEventListener("click", () => { elegir(t, b); reproducir(); });
    selector.append(b);
    if (i === 0) elegir(t, b);
  });
  ver.addEventListener("click", () => { reproducir(); video.focus({ preventScroll: true }); });
  video.addEventListener("play", () => { video.controls = true; ver.hidden = true; document.body.classList.add("viendo"); });
  video.addEventListener("pause", () => document.body.classList.remove("viendo"));
  video.addEventListener("ended", () => { ver.hidden = false; document.body.classList.remove("viendo"); });
  /* Si sale de la vista, se pausa y vuelve la canción */
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting && !document.fullscreenElement && !video.webkitDisplayingFullscreen) video.pause();
  }, { threshold: 0.2 }).observe($("#pantalla"));

  G.creditos.forEach(([papel, quien]) => {
    $("#lista-creditos").append(crear("div", {}, crear("dt", { textContent: papel }), crear("dd", { textContent: quien })));
  });

  const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* modo privado: no se guarda */ } };
  G.estrenos.forEach((e) => {
    const b = crear("button", { type: "button", className: `afiche entra ${e.color}` },
      crear("strong", { textContent: e.t }),
      crear("span", { textContent: e.d }),
      crear("span", { className: "sello", textContent: "Apartado" }));
    b.querySelector(".sello").setAttribute("aria-hidden", "true");
    b.setAttribute("aria-pressed", String(leer(`estreno-${e.id}`) === "1"));
    b.addEventListener("click", () => {
      const si = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(si));
      guardar(`estreno-${e.id}`, si ? "1" : "0");
    });
    $("#afiches").append(b);
  });

  /* ---------- Días de rodaje ---------- */
  const inicio = new Date(...G.estreno);
  const contar = () => {
    const s = Math.max(0, Math.floor((Date.now() - inicio) / 1000));
    $("#dias").textContent = Math.floor(s / 86400);
    const dos = (n) => String(n).padStart(2, "0");
    $("#horas").textContent = `y ${dos(Math.floor(s / 3600) % 24)} h ${dos(Math.floor(s / 60) % 60)} min ${dos(s % 60)} s`;
  };
  contar();
  setInterval(contar, 1000);

  /* ---------- Música: una sola canción, desde la cuenta regresiva ---------- */
  const cancion = $("#musica");
  const boton = $("#sonido");
  let conMusica = false;
  let fundido = 0;
  // En iPhone el volumen no se puede cambiar: allí se reproduce o se pausa, sin fundido.
  const conVolumen = (() => { const a = new Audio(); a.volume = 0.5; return a.volume === 0.5; })();
  const pintarBoton = () => boton.setAttribute("aria-pressed", String(conMusica));
  const tocar = () => cancion.play().catch((e) => {
    if (e.name === "NotAllowedError") { conMusica = false; pintarBoton(); }
  });
  const mezclar = () => {
    cancelAnimationFrame(fundido);
    const meta = conMusica && video.paused ? 0.7 : 0;
    if (meta > 0 && cancion.paused) tocar();
    if (!conVolumen) { if (meta === 0) cancion.pause(); return; }
    const paso = () => {
      const v = cancion.volume + (meta - cancion.volume) * 0.08;
      cancion.volume = Math.abs(meta - v) < 0.01 ? meta : lim(v);
      if (cancion.volume !== meta) fundido = requestAnimationFrame(paso);
      else if (meta === 0) cancion.pause();
    };
    paso();
  };
  const sonar = () => { conMusica = true; cancion.muted = false; pintarBoton(); mezclar(); };
  boton.addEventListener("click", () => { conMusica = !conMusica; cancion.muted = false; pintarBoton(); mezclar(); });
  ["play", "pause", "ended"].forEach((ev) => video.addEventListener(ev, mezclar));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancion.pause(); else mezclar();
  });
  // Al repetirse, se salta la entrada acelerada y arranca donde ya suena fuerte.
  cancion.addEventListener("ended", () => { cancion.currentTime = 11; mezclar(); });
  cancion.volume = 0;

  /* ---------- Entrada: cortar boleto, cuenta, telón ---------- */
  const CUENTA = 15; // segundos de cuenta regresiva
  const entrada = $("#entrada");
  const principal = $("main");
  principal.inert = true;
  let terminado = false;
  let relojes = [];
  const abrir = () => {
    if (terminado) return;
    terminado = true;
    relojes.forEach(clearTimeout);
    $("#cuenta").hidden = true;
    $("#boleto").hidden = true;
    entrada.classList.add("abierto");
    document.body.classList.remove("cerrado");
    principal.inert = false;
    principal.tabIndex = -1;
    principal.focus({ preventScroll: true });
    boton.hidden = false;
    setTimeout(() => { entrada.hidden = true; }, calma ? 0 : 2000);
    pedir();
  };
  $("#cortar").addEventListener("click", () => {
    if (calma) { sonar(); abrir(); return; }
    // El iPhone solo deja sonar lo que arranca con un toque: empieza en silencio
    // y se oye desde el principio cuando aparece la cuenta.
    cancion.muted = true;
    cancion.play().catch(() => {});
    $("#boleto").classList.add("roto");
    relojes = [
      setTimeout(() => {
        $("#cuenta").hidden = false;
        $("#saltar").focus();
        cancion.currentTime = 0;
        sonar();
      }, 800),
      ...Array.from({ length: CUENTA - 1 }, (_, i) =>
        setTimeout(() => { $("#numero").textContent = CUENTA - 1 - i; }, 800 + (i + 1) * 1000)),
      setTimeout(abrir, 800 + CUENTA * 1000),
    ];
  }, { once: true });
  $("#saltar").addEventListener("click", abrir);

  /* ---------- Escenas ligadas al scroll ---------- */
  const escenas = [];
  const escena = (sel, pintar) => escenas.push({ el: $(sel), pintar, p: -1 });

  /* 1. Entrar por las letras */
  const zoom = $("#zoom");
  const fotoPortada = $(".portada-foto");
  escena("#portada", (p) => {
    if (calma) return;
    const z = suave(tramo(p, 0.04, 0.72));
    const escala = 1 + Math.pow(z, 3) * 34;
    // Se entra por el trazo de la letra central (la Q), no por su hueco.
    let cx = innerWidth / 2;
    const cy = innerHeight / 2;
    const palabra = $("#palabra");
    if (palabra.getNumberOfChars() > 2) {
      const q = palabra.getExtentOfChar(2);
      cx = q.x + q.width * 0.17;
    }
    zoom.setAttribute("transform", `translate(${cx} ${cy}) scale(${escala}) translate(${-cx} ${-cy})`);
    $("#mascara").style.opacity = 1 - tramo(p, 0.6, 0.74);
    $("#marquesina").style.opacity = 1 - tramo(p, 0.02, 0.18);
    fotoPortada.style.transform = `scale(${1.18 - 0.18 * suave(tramo(p, 0, 0.8))})`;
    const h = $("#hechos");
    const t = suave(tramo(p, 0.72, 0.9));
    h.style.opacity = t;
    h.style.transform = `translateY(${(1 - t) * 40}px)`;
  });

  /* 2. El chat avanza mensaje a mensaje */
  const tarjeta = $("#tarjeta");
  const iTarjeta = pasos.findIndex((x) => x.tarjeta);
  tarjeta.firstElementChild.textContent = pasos[iTarjeta]?.tarjeta ?? "";
  escena("#mensaje", (p) => {
    // La tarjeta de tiempo ocupa tres turnos para que se pueda leer.
    const turnos = pasos.length + 2;
    let t = Math.floor(tramo(p, 0, 0.92) * turnos);
    const enTarjeta = t >= iTarjeta && t <= iTarjeta + 2;
    tarjeta.classList.toggle("visible", enTarjeta && !calma);
    if (t > iTarjeta + 2) t -= 2; else if (enTarjeta) t = iTarjeta;
    pasos.forEach((paso, i) => {
      if (!paso.li) return;
      const ver = calma || i <= t;
      paso.li.classList.toggle("visible", ver);
      paso.li.classList.toggle("oculto", !ver);
    });
  });

  /* 3. El marco se abre a pantalla completa */
  const marco = $("#marco");
  const sub = $("#subtitulo");
  escena("#toma", (p) => {
    const a = suave(tramo(p, 0.06, 0.5));
    const ancho = innerWidth >= 800;
    const de = ancho ? [24, 36, 14, 36] : [30, 22, 24, 22];
    if (!calma) {
      marco.style.clipPath = `inset(${de.map((v) => `${v * (1 - a)}%`).join(" ")} round ${16 * (1 - a)}px)`;
      $("#toma-titulo").style.opacity = 1 - tramo(p, 0.08, 0.25);
    }
    $("#toma-foto").style.transform = `scale(${1 + 0.12 * tramo(p, 0.4, 1)})`;
    const i = Math.min(G.subtitulos.length - 1, Math.floor(tramo(p, 0.4, 0.96) * G.subtitulos.length));
    sub.textContent = p > 0.4 || calma ? G.subtitulos[calma ? 1 : i] : "";
  });

  /* 4. El carrete corre de lado */
  const cuadros = [...tira.querySelectorAll("img")];
  escena("#carrete", (p) => {
    if (calma) return;
    const viaje = Math.max(0, tira.scrollWidth - innerWidth);
    tira.style.transform = `translate3d(${-viaje * tramo(p, 0.06, 0.96)}px, 0, 0)`;
    cuadros.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.right < 0 || r.left > innerWidth) return;
      const d = (r.left + r.width / 2 - innerWidth / 2) / innerWidth;
      img.style.translate = `${-d * 6}% 0`;
    });
  });

  /* Stop motion: se cambia de foto unas cuantas veces y se detiene */
  const actos = [...document.querySelectorAll("#actos .acto")];
  let actoActual = 0;
  let latido = 0;
  function animar(acto) {
    clearInterval(latido);
    const fotos = [...acto.querySelectorAll("img")];
    if (calma || fotos.length < 2) return;
    let n = 0;
    latido = setInterval(() => {
      n += 1;
      fotos.forEach((f, i) => f.classList.toggle("on", i === n % fotos.length));
      if (n >= 12) clearInterval(latido);
    }, 360);
  }
  escena("#plastilina", (p) => {
    if (calma) return;
    const i = Math.min(actos.length - 1, Math.floor(tramo(p, 0, 0.97) * actos.length));
    if (i === actoActual) return;
    actoActual = i;
    actos.forEach((a, k) => a.classList.toggle("activo", k === i));
    animar(actos[i]);
  });

  /* Las postales caen una a una sobre la mesa */
  const giros = [-6, 5, -3, 7, -5, 2, -8, 4, -2, 6, -4, 3];
  escena("#postales", (p) => {
    if (calma) return;
    const t = tramo(p, 0, 0.94) * postales.length;
    postales.forEach((li, i) => {
      const a = i === 0 ? 1 : suave(lim(t - i + 0.25));
      const giro = giros[i % giros.length];
      li.style.opacity = a > 0 ? 1 : 0;
      li.style.transform = `translate(calc(-50% + ${giro * 2}px), calc(-50% + ${(1 - a) * 110}svh)) rotate(${giro + (1 - a) * 24}deg)`;
    });
  });

  /* 5. El reloj de la llamada y las capturas que se abren en abanico */
  const reloj = $("#reloj");
  const notaReloj = $("#reloj-nota");
  escena("#llamadas", (p) => {
    const a = calma ? 1 : tramo(p, 0.05, 0.8);
    const s = Math.round(G.llamada.segundos * a);
    const dos = (n) => String(n).padStart(2, "0");
    reloj.textContent = `${Math.floor(s / 3600)}:${dos(Math.floor(s / 60) % 60)}:${dos(s % 60)}`;
    notaReloj.textContent = a >= 1 ? G.llamada.fin : `Llamada en curso con ${G.llamada.nombre}`;
    const abre = suave(tramo(p, 0.1, 0.7));
    const paso = Math.min(innerWidth * 0.3, 230);
    capturas.forEach((img, i) => {
      const k = i - (capturas.length - 1) / 2;
      img.style.transform = `translateX(${k * paso * (calma ? 1 : abre)}px) translateY(${Math.abs(k) * 18}px) rotate(${k * 9 * (calma ? 1 : abre)}deg)`;
    });
  });

  /* 7. Créditos que ruedan */
  const rollo = $("#rollo");
  escena("#creditos", (p) => {
    if (calma) return;
    const desde = innerHeight * 0.75;
    const hasta = -(rollo.offsetHeight - innerHeight * 0.7);
    rollo.style.transform = `translate3d(0, ${desde + (hasta - desde) * p}px, 0)`;
  });

  /* 9. El lirio se dibuja y "Fin" cambia de opinión */
  const trazos = [...document.querySelectorAll("#lirio path")];
  const rotulo = $("#rotulo");
  escena("#fin", (p) => {
    const q = calma ? 1 : p;
    trazos.forEach((t, i) => t.style.setProperty("--t", suave(tramo(q, i * 0.055, i * 0.055 + 0.26))));
    $("#lirio").style.setProperty("--relleno", suave(tramo(q, 0.5, 0.72)));
    const sigue = q > 0.78;
    rotulo.textContent = sigue ? "Continuará" : "Fin";
    rotulo.classList.toggle("sigue", sigue);
    $("#nota").classList.toggle("visible", q > 0.8);
  });

  /* Cintas de "detrás de cámaras": corren en sentidos opuestos */
  const detras = $("#detras");
  const moverCintas = () => {
    if (calma) return;
    const r = detras.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = tramo((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
    cintas.forEach((c, i) => {
      const viaje = Math.max(0, c.scrollWidth - innerWidth);
      c.style.transform = `translate3d(${-viaje * (i ? 1 - p : p)}px, 0, 0)`;
    });
  };

  /* Bucle: suaviza el avance para que se sienta como una cámara */
  const barra = $("#avance span");
  let cuadroPedido = 0;
  const pintar = () => {
    cuadroPedido = 0;
    let sigue = false;
    // Primero se mide todo y después se pinta, para no forzar recálculos.
    const medidas = escenas.map((e) => e.el.getBoundingClientRect());
    escenas.forEach((e, i) => {
      const r = medidas[i];
      const meta = lim(-r.top / Math.max(1, r.height - innerHeight));
      let p = e.p < 0 || calma || Math.abs(meta - e.p) < 0.0008 ? meta : e.p + (meta - e.p) * 0.2;
      const cerca = r.bottom > -innerHeight && r.top < innerHeight * 2;
      if (!cerca) p = meta;
      if (p !== e.p || cerca) e.pintar(p);
      e.p = p;
      if (p !== meta) sigue = true;
    });
    moverCintas();
    barra.style.transform = `scaleX(${scrollY / Math.max(1, raiz.scrollHeight - innerHeight)})`;
    if (sigue) pedir();
  };
  function pedir() { if (!cuadroPedido) cuadroPedido = requestAnimationFrame(pintar); }
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", () => { escenas.forEach((e) => { e.p = -1; }); pedir(); });
  document.fonts?.ready.then(pedir);
  addEventListener("load", pedir);

  /* Entradas al llegar */
  const vigia = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visto"); vigia.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".entra").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    el.addEventListener("transitionend", () => { el.style.transitionDelay = "0ms"; }, { once: true });
    vigia.observe(el);
  });

  $("#otra-vez").addEventListener("click", () => scrollTo({ top: 0, behavior: calma ? "auto" : "smooth" }));
  pedir();
})();
