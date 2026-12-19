(function() {
	var OPTION = "2";
	var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	var BR = window.GG_BRANDS,
		cur = 2;
	var o1 = (function() {
		var sec = document.querySelector(".o1"),
			vx = document.getElementById("o1vx"),
			cv = document.getElementById("o1c"),
			ctx = cv.getContext("2d"),
			left = document.getElementById("o1left"),
			portal = document.getElementById("o1portal"),
			curEl = document.getElementById("o1cur");
		sec.querySelectorAll(".chip .sc span").forEach(function(sp) {
			sp.setAttribute("data-t", sp.textContent)
		});
		var stk = document.getElementById("o1stk");
		// each brand's ring: whole words only, spaced to close the circle exactly
		function ringSvg(n) {
			var r = 86,
				c = 2 * Math.PI * r,
				u = n.toUpperCase() + "  ·  ",
				k = Math.max(2, Math.round(c / (u.length * 9)));
			var t = "";
			for (var q = 0; q < k; q++) t += u;
			return '<svg viewBox="0 0 200 200"><defs><path id="rp' + n.replace(/\W/g, "") + '" d="M100,14 a86,86 0 1,1 -0.01,0"/></defs><circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="1 3"/><text font-family="JetBrains Mono" font-weight="500" font-size="13" fill="currentColor"><textPath href="#rp' + n.replace(/\W/g, "") + '" textLength="' + (c - 2).toFixed(1) + '" lengthAdjust="spacing">' + t.replace(/&/g, "&amp;") + '</textPath></text></svg>'
		}

		function cardHtml(b) {
			var nm = b.n.replace(/&/g, "&amp;");
			return '<div class="gcd ga" style="--bc:' + b.c + ';--bt:' + b.t + ';--gm:' + GG_GM(b.c) + '"><svg class="gg" viewBox="0 0 64 64" aria-hidden="true"><path d="M55.75 46.84A28 28 0 1 1 55.75 17.16" stroke-width="7" stroke-linecap="round" stroke="currentColor" fill="none"/><path d="M60.5 28.5H37.5a3.5 3.5 0 0 0 0 7H60.5a3.5 3.5 0 0 0 0-7Z" fill="#FF6A3D"/></svg><div class="mid"><svg class="lgo" viewBox="0 0 24 24" role="img" aria-label="' + nm + '"><path d="' + b.l + '" fill="currentColor"/></svg></div><div class="row"><span>Gift card</span><b>' + b.v + '</b></div><div class="gl2"></div></div>'
		}
		var slots = [0, 1, 2].map(function(k) {
			var d = document.createElement("div");
			d.className = "slot p" + k;
			d.innerHTML = cardHtml(BR[k]);
			stk.appendChild(d);
			return {
				el: d,
				pos: k
			}
		});
		var nextB = 3;
		var R0 = 600,
			rings = [],
			SPR = 1300;
		var words = ["GIFTERGATEWAY", "GIFT CARDS", "GIFTERGATEWAY"].concat(BR.map(function(b) {
			return (b.n + " " + b.v).toUpperCase()
		}));
		var RING = ["GIFTERGATEWAY  ·  GIFT CARDS", "BUY ONE  ·  SEND ONE  ·  SELL ONE", "{B}  ·  GIFTERGATEWAY", "EVERY GIFT CARD, ONE CALL AWAY"];
		window.GG_RINGS = RING;

		function seedR(s) {
			return function() {
				s = (s * 16807) % 2147483647;
				return s / 2147483647
			}
		}

		function makeRing(i) {
			var rnd = seedR(31 + i * 7),
				c = document.createElement("canvas");
			c.width = c.height = SPR;
			var x = c.getContext("2d");
			x.translate(SPR / 2, SPR / 2);
			x.fillStyle = "#e9e9e9";
			x.font = '500 30px "JetBrains Mono", monospace';
			x.textAlign = "center";
			x.textBaseline = "middle";
			// brand logos round the ring, tops outward (v2.1)
			var N = 24,
				sz = 46;
			for (var a = 0; a < N; a++) {
				var bb = BR[(a + i) % BR.length];
				if (!bb.l) continue;
				var p = new Path2D(bb.l);
				x.save();
				x.rotate(a / N * Math.PI * 2 + i * .13);
				x.translate(0, -R0);
				x.scale(sz / 24, sz / 24);
				x.translate(-12, -12);
				x.fill(p);
				x.restore()
			}
			// dotted guide
			x.fillStyle = "rgba(233,233,233,.28)";
			var rd = R0 - 34,
				nd = Math.floor(2 * Math.PI * rd / 14);
			for (var d = 0; d < nd; d++) {
				var aa = d / nd * Math.PI * 2;
				x.beginPath();
				x.arc(Math.cos(aa) * rd, Math.sin(aa) * rd, 1.3, 0, 7);
				x.fill()
			}
			return c;
		}
		for (var i = 0; i < 26; i++) rings.push({
			img: makeRing(i),
			z: 1 + i * .62,
			rot: i * .7,
			sp: (i % 2 ? 1 : -1) * (.035 + (i % 5) * .012)
		});
		var fontsOk = false;

		function rebuild() {
			if (fontsOk) return;
			fontsOk = true;
			rings.forEach(function(r, i) {
				r.img = makeRing(i)
			})
		}
		if (document.fonts && document.fonts.load) document.fonts.load('500 30px "JetBrains Mono"').then(function() {
			if (document.fonts.check('500 30px "JetBrains Mono"')) rebuild()
		});
		var st = {
			p: 0,
			tp: 0,
			hold: 0,
			raf: 0,
			last: 0,
			mx: -1,
			my: -1,
			bi: 0,
			swapT: 0
		};

		function size() {
			var w = vx.clientWidth,
				h = vx.clientHeight,
				dpr = Math.min(devicePixelRatio, 2);
			if (cv.width !== Math.round(w * dpr)) {
				cv.width = Math.round(w * dpr);
				cv.height = Math.round(h * dpr)
			}
			return {
				w: w,
				h: h,
				dpr: dpr
			}
		}

		function reset() {
			nextB = 3;
			slots.forEach(function(o, k) {
				o.pos = k;
				o.el.className = "slot nt p" + k;
				o.el.innerHTML = cardHtml(BR[k])
			});
			void stk.offsetWidth;
			slots.forEach(function(o) {
				o.el.classList.remove("nt")
			})
		}

		function advance() {
			if (RM) return;
			slots.forEach(function(o) {
				if (o.pos === 0) {
					o.pos = 3;
					o.el.className = "slot out";
					var el = o.el,
						ob = o;
					setTimeout(function() {
						el.className = "slot nt p2 in";
						el.innerHTML = cardHtml(BR[nextB % BR.length]);
						nextB++;
						ob.pos = 2;
						void el.offsetWidth;
						el.classList.remove("nt");
						el.classList.remove("in")
					}, 820)
				} else {
					o.pos--;
					o.el.className = "slot p" + o.pos
				}
			})
		}

		function draw(now) {
			var dt = Math.min(.05, (now - (st.last || now)) / 1000);
			st.last = now;
			var s = size(),
				W = s.w,
				H = s.h,
				mob = W < 900;
			st.p += (st.tp - st.p) * Math.min(1, dt * 4);
			var p = st.p,
				e = p;
			// panel opens from half to full
			var cl = mob ? 0 : 50 * (1 - e),
				ek = mob + ":" + e.toFixed(4);
			if (ek !== st.ek) {
				st.ek = ek;
				vx.style.clipPath = mob ? "" : "inset(0 0 0 " + cl + "%)";
				left.style.transform = "translateX(" + (-e * 30) + "%)";
				var dv = document.getElementById("o1dive");
				if (dv) dv.style.opacity = String(Math.max(0, 1 - e * 1.6));
				left.style.opacity = String(1 - e * 1.4)
			}
			var cx = mob ? W / 2 : (W * (.75 - .25 * e)),
				cy = mob ? H * .27 : H / 2;
			ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
			ctx.clearRect(0, 0, W, H);
			var camZ = -.2 + e * 3.1 + st.hold * .25,
				f = Math.min(W, H) * (mob ? 1.1 : .9);
			st.hold += ((st.down ? 1 : 0) - st.hold) * Math.min(1, dt * 3);
			var spd = 1 + st.hold * 7 + e * 2;
			for (var i = rings.length - 1; i >= 0; i--) {
				var r = rings[i];
				r.rot += r.sp * dt * spd;
				var dz = r.z - camZ;
				if (dz < .12) continue;
				var sr = f / dz,
					sc = sr / R0;
				var al = Math.min(1, (dz - .12) * 2.2) * Math.min(1, 3.2 / dz + .15);
				ctx.save();
				ctx.globalAlpha = al;
				ctx.translate(cx, cy);
				ctx.rotate(r.rot);
				ctx.drawImage(r.img, -SPR / 2 * sc, -SPR / 2 * sc, SPR * sc, SPR * sc);
				ctx.restore()
			}
			ctx.globalAlpha = 1;
			// centre disc that opens on the dive
			st.w = (st.w || 0) + ((st.wt || 0) - (st.w || 0)) * Math.min(1, dt * 5);
			var wq = st.w * st.w * (3 - 2 * st.w),
				d0 = 12 + e * Math.min(W, H) * .34,
				dmax = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 4,
				dr = d0 + (dmax - d0) * wq;
			ctx.fillStyle = "#e9e9e9";
			ctx.beginPath();
			ctx.arc(cx, cy, dr, 0, 7);
			ctx.fill();
			portal.style.left = cx + "px";
			portal.style.top = cy + "px";
			var ps = Math.max(0, (e - .35) / .65);
			portal.style.transform = "translate(-50%,-50%) rotate(" + (-6 + 6 * ps) + "deg) scale(" + (ps * (mob ? .8 : 1)) + ")";
			if (e > .9 && st.w < .02) {
				st.swapT += dt;
				if (st.swapT > 3.4) {
					st.swapT = 0;
					advance()
				}
			} else st.swapT = 0;
			// tilt, foil and glare follow the pointer, or sway on their own
			var tx, ty2;
			if (st.mx >= 0 && e > .5) {
				var pr = portal.getBoundingClientRect(),
					sr2 = sec.getBoundingClientRect();
				tx = Math.max(-1, Math.min(1, (st.mx + sr2.left - (pr.left + pr.width / 2)) / (pr.width * .8)));
				ty2 = Math.max(-1, Math.min(1, (st.my + sr2.top - (pr.top + pr.height / 2)) / (pr.height * .8)))
			} else {
				tx = Math.sin(now / 1700) * .6;
				ty2 = Math.cos(now / 2300) * .4
			}
			st.tx = (st.tx || 0) + (tx - (st.tx || 0)) * Math.min(1, dt * 3);
			st.ty = (st.ty || 0) + (ty2 - (st.ty || 0)) * Math.min(1, dt * 3);
			stk.style.setProperty("--ry", (st.tx * 9).toFixed(2) + "deg");
			stk.style.setProperty("--rx", (-st.ty * 7).toFixed(2) + "deg");
			stk.style.setProperty("--gx", (50 + st.tx * 40).toFixed(1) + "%");
			stk.style.setProperty("--gy", (30 + st.ty * 40).toFixed(1) + "%");
			if (st.mx >= 0) {
				curEl.style.left = st.mx + "px";
				curEl.style.top = st.my + "px"
			}
			if (!RM) st.raf = requestAnimationFrame(draw);
		}

		function wheel() {
			st.tp = Math.max(0, Math.min(1, window.scrollY / (innerHeight * .6)));
			st.wt = Math.max(0, Math.min(1, (window.scrollY - innerHeight * .6) / (innerHeight * .32)))
		}
		var ty = null;

		function ts(e) {
			ty = e.touches[0].clientY
		}

		function tm(e) {
			if (ty === null) return;
			var y = e.touches[0].clientY;
			st.tp = Math.max(0, Math.min(1, st.tp + (ty - y) * .004));
			ty = y
		}
		vx.addEventListener("pointermove", function(e) {
			var r = sec.getBoundingClientRect();
			st.mx = e.clientX - r.left;
			st.my = e.clientY - r.top;
			curEl.style.opacity = st.tp > .5 ? 0 : 1
		});
		vx.addEventListener("pointerleave", function() {
			curEl.style.opacity = 0
		});
		vx.addEventListener("pointerdown", function() {
			st.down = true;
			curEl.textContent = "Spinning"
		});
		window.addEventListener("pointerup", function() {
			st.down = false;
			curEl.textContent = "Hold to spin · scroll to dive"
		});
		document.getElementById("o1dive").addEventListener("click", function() {
			window.scrollTo({
				top: innerHeight * 1.02,
				behavior: "smooth"
			})
		});
		return {
			start: function() {
				st.p = st.tp = 0;
				st.last = 0;
				st.ek = "";
				st.swapT = 0;
				reset();
				window.addEventListener("scroll", wheel, {
					passive: true
				});
				wheel();
				if (RM) {
					draw(performance.now())
				} else st.raf = requestAnimationFrame(draw)
			},
			stop: function() {
				cancelAnimationFrame(st.raf);
				window.removeEventListener("scroll", wheel)
			},
			dive: function(v) {
				st.tp = v;
				if (RM) {
					st.p = v;
					draw(performance.now())
				}
			},
			st: st,
			card: function(i) {
				return cardHtml(BR[i % BR.length])
			},
			portal: portal
		};
	})();




	/* reveals; unbuilt links */
	(function() {
		var io = new IntersectionObserver(function(es) {
			es.forEach(function(e) {
				if (e.isIntersecting) {
					e.target.classList.add("on");
					io.unobserve(e.target)
				}
			})
		}, {
			rootMargin: "0px 0px -12% 0px"
		});
		document.querySelectorAll("[data-v]").forEach(function(n) {
			io.observe(n)
		});
		/* unbuilt pages */
		var tip = document.getElementById("tip"),
			tt;
		document.addEventListener("click", function(e) {
			var a = e.target.closest('a[href="#"]');
			if (!a || a.hasAttribute("data-gg-cookie")) return;
			e.preventDefault();
			e.stopPropagation();
			var r = a.getBoundingClientRect();
			tip.classList.add("show");
			var w = tip.offsetWidth,
				h = tip.offsetHeight,
				x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)),
				y = r.top - h - 12,
				below = false;
			if (y < 8) {
				y = r.bottom + 12;
				below = true
			}
			tip.classList.toggle("below", below);
			tip.style.left = x + "px";
			tip.style.top = y + "px";
			tip.style.setProperty("--ax", (r.left + r.width / 2 - x) + "px");
			clearTimeout(tt);
			tt = setTimeout(function() {
				tip.classList.remove("show")
			}, 1600)
		}, true);
		window.addEventListener("scroll", function() {
			tip.classList.remove("show")
		}, {
			passive: true
		});
	})();

	var clamp = function(v, a, b) {
			return Math.max(a, Math.min(b, v))
		},
		ease = function(t) {
			return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
		};
	/* smooth scroll v2.4: time based damping (Lenis style), wheel and keys */
	(function() {
		if (RM || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
		var K = 9,
			target = window.scrollY,
			cur = target,
			raf = 0,
			last = 0;

		function max() {
			return document.documentElement.scrollHeight - innerHeight
		}

		function go() {
			if (!raf) {
				cur = window.scrollY;
				last = performance.now();
				raf = requestAnimationFrame(tick)
			}
		}

		function tick(now) {
			var dt = Math.min(.05, (now - last) / 1000);
			last = now;
			cur += (target - cur) * (1 - Math.exp(-K * dt));
			if (Math.abs(target - cur) < .4) {
				cur = target;
				window.scrollTo(0, cur);
				raf = 0;
				return
			}
			window.scrollTo(0, cur);
			raf = requestAnimationFrame(tick)
		}
		window.addEventListener("wheel", function(e) {
			if (e.ctrlKey) return;
			var el = e.target;
			while (el && el !== document.body) {
				if (el.scrollHeight > el.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) return;
				el = el.parentElement
			}
			e.preventDefault();
			var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
			target = clamp((raf ? target : window.scrollY) + d, 0, max());
			go()
		}, {
			passive: false
		});
		window.addEventListener("keydown", function(e) {
			var t = e.target;
			if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
			if (e.metaKey || e.ctrlKey || e.altKey) return;
			var h = innerHeight * .85,
				m = {
					ArrowDown: 120,
					ArrowUp: -120,
					PageDown: h,
					PageUp: -h,
					" ": e.shiftKey ? -h : h
				};
			var base = raf ? target : window.scrollY;
			if (e.key in m) {
				if (e.key === " " && t && /BUTTON|A/.test(t.tagName)) return;
				e.preventDefault();
				target = clamp(base + m[e.key], 0, max());
				go()
			} else if (e.key === "Home") {
				e.preventDefault();
				target = 0;
				go()
			} else if (e.key === "End") {
				e.preventDefault();
				target = max();
				go()
			}
		});
		window.addEventListener("scroll", function() {
			if (!raf) {
				target = cur = window.scrollY
			}
		}, {
			passive: true
		});
	})();
	/* images: smooth reveal and inner parallax (v2.4) */
	(function() {
		var imgs = [].slice.call(document.querySelectorAll(".tile img,.wc .md img,.why .rail .thumb img"));
		imgs.forEach(function(i) {
			i.classList.add("rv")
		});
		var io = new IntersectionObserver(function(es) {
			es.forEach(function(e) {
				if (!e.isIntersecting) return;
				var im = e.target;
				io.unobserve(im);
				var p = im.decode ? im.decode().catch(function() {}) : Promise.resolve();
				p.then(function() {
					requestAnimationFrame(function() {
						im.classList.add("in")
					})
				})
			})
		}, {
			rootMargin: "0px 0px -6% 0px"
		});
		imgs.forEach(function(i) {
			io.observe(i)
		});
		if (RM) {
			imgs.forEach(function(i) {
				i.classList.add("in")
			});
			return
		}
		var par = [].slice.call(document.querySelectorAll(".tile img"));

		function tick() {
			var vh = innerHeight;
			for (var k = 0; k < par.length; k++) {
				var im = par[k],
					r = im.parentNode.getBoundingClientRect();
				if (r.bottom < -80 || r.top > vh + 80) continue;
				var c = (r.top + r.height / 2 - vh / 2) / vh;
				im.style.setProperty("--ip", (c * -r.height * .09).toFixed(1) + "px")
			}
			requestAnimationFrame(tick)
		}
		requestAnimationFrame(tick);
	})();

	/* every chip label rolls on hover */
	document.querySelectorAll(".chip .sc span").forEach(function(sp) {
		if (!sp.getAttribute("data-t")) sp.setAttribute("data-t", sp.textContent)
	});
	/* who: the names drift up round the company line, the line fills word by word */
	(function() {
		var sec = document.getElementById("who"),
			cols = [].slice.call(document.querySelectorAll(".tcol")),
			centre = document.getElementById("centre"),
			words = [].slice.call(document.querySelectorAll("#say span"));
		if (RM) {
			words.forEach(function(w) {
				w.classList.add("on")
			});
			return
		}
		var mob = innerWidth <= 900;

		function onS() {
			var r = sec.getBoundingClientRect(),
				q = clamp(-r.top / (r.height - innerHeight), 0, 1),
				Hh = innerHeight;
			var d = q * (r.height - Hh);
			cols.forEach(function(c, i) {
				var sp = (i === 0 || i === 3) ? 1.52 : 1,
					base = Hh * .62;
				c.style.transform = "translate3d(0," + (base - d * sp).toFixed(1) + "px,0)"
			});
			var wq = clamp((q - .08) / .5, 0, 1),
				n = Math.round(wq * words.length);
			words.forEach(function(w, i) {
				w.classList.toggle("on", i < n)
			});
			centre.style.setProperty("--bo", String(clamp((q - .5) / .1, 0, 1)));
		}
		window.addEventListener("scroll", onS, {
			passive: true
		});
		window.addEventListener("resize", function() {
			mob = innerWidth <= 900;
			onS()
		});
		onS();
	})();
	/* a card from the stack follows the scroll into the company section */
	(function() {
		if (RM || innerWidth <= 900) return;
		var dock = document.getElementById("dock"),
			who = document.getElementById("who"),
			el = document.createElement("div");
		el.className = "travel";
		el.id = "travel";
		el.innerHTML = '<div class="tstk">' + o1.card(0) + '</div>';
		document.body.appendChild(el);
		var portal = o1.portal;

		function onS() {
			var vh = innerHeight,
				t = clamp((scrollY - vh) / (vh * .9), 0, 1),
				show = scrollY > vh * .98;
			if (!show) {
				var fc = document.querySelector("#o1stk .slot.p0 .gcd");
				if (fc) {
					var q0 = fc.getBoundingClientRect();
					if (q0.width > 20) el._r = q0
				}
			}
			var r0 = el._r || {
				left: innerWidth / 2 - 135,
				top: vh / 2 - 182,
				width: 270,
				height: 365
			};
			var dr = dock.getBoundingClientRect(),
				pw = r0.width,
				ph = r0.height,
				px = r0.left,
				py = r0.top;
			var e = ease(t),
				x = px + (dr.left - px) * e,
				y = py + (Math.min(dr.top, vh * .5 - dr.height / 2) - py) * e,
				w = pw + (dr.width - pw) * e,
				h = ph + (dr.height - ph) * e;
			var wr = who.getBoundingClientRect();
			if (wr.bottom < 0) show = false;
			if (show && !el._on) {
				var fr = document.querySelector("#o1stk .slot.p0");
				if (fr) el.querySelector(".tstk").innerHTML = fr.innerHTML
			}
			el._on = show;
			el.style.opacity = show ? 1 : 0;
			el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
			el.style.width = w.toFixed(1) + "px";
			el.style.height = h.toFixed(1) + "px";
			el.style.setProperty("--rz", (-8 * e).toFixed(2) + "deg");
			el.style.setProperty("--ry", (Math.sin(t * Math.PI) * -30).toFixed(2) + "deg");
			var kf = clamp((scrollY - vh * .9) / (vh * .4), 0, 1),
				ef = ease(kf);
			[].forEach.call(document.querySelectorAll("#o1stk .slot"), function(sl) {
				var g = sl.querySelector(".gcd");
				if (!g) return;
				if (sl.classList.contains("p0")) {
					sl.style.visibility = show ? "hidden" : "";
					g.style.transform = "";
					return
				}
				var dir = sl.classList.contains("p1") ? 1 : -1;
				g.style.transform = kf > 0 ? "translate3d(" + (dir * ef * innerWidth * .75).toFixed(1) + "px," + (-ef * vh * .25).toFixed(1) + "px,0) rotate(" + (dir * ef * 28).toFixed(1) + "deg)" : ""
			});
			portal.style.opacity = 1
		}
		window.addEventListener("scroll", onS, {
			passive: true
		});
		window.addEventListener("resize", onS);
		onS();
	})();
	/* the rail's last picture flies down to open the chapters */
	(function() {
		if (RM || innerWidth <= 900) return;
		var src = document.querySelector("#track .wc:last-child .md"),
			dst = document.querySelector("#why .item .thumb"),
			why = document.getElementById("why"),
			el = document.createElement("div");
		el.className = "fly";
		el.id = "fly";
		var im = src.querySelector("img").cloneNode();
		im.removeAttribute("loading");
		im.className = "";
		im.style.cssText = "opacity:1;scale:1;filter:none";
		el.appendChild(im);
		document.body.appendChild(el);

		function onS() {
			var vh = innerHeight,
				wr = why.getBoundingClientRect(),
				t = clamp(1 - wr.top / vh, 0, 1);
			if (t <= 0 || t >= 1) {
				el.style.opacity = 0;
				src.style.visibility = "";
				dst.style.visibility = "";
				return
			}
			var a = src.getBoundingClientRect(),
				b = dst.getBoundingClientRect(),
				e = ease(t);
			src.style.visibility = "hidden";
			dst.style.visibility = "hidden";
			el.style.opacity = 1;
			el.style.transform = "translate(" + (a.left + (b.left - a.left) * e).toFixed(1) + "px," + (a.top + (b.top - a.top) * e).toFixed(1) + "px)";
			el.style.width = (a.width + (b.width - a.width) * e).toFixed(1) + "px";
			el.style.height = (a.height + (b.height - a.height) * e).toFixed(1) + "px"
		}
		window.addEventListener("scroll", onS, {
			passive: true
		});
		onS();
	})();
	/* binary hover: the photo resolves into ones and zeros under the pointer */
	(function() {
		if (RM || !window.matchMedia("(hover:hover)").matches) return;
		var CELL = 5;
		document.querySelectorAll(".tile").forEach(function(t) {
			var img = t.querySelector("img"),
				cv = null,
				x, raf = 0,
				on = false,
				t0 = 0,
				px = .5,
				py = .5,
				cols, rows, W, H, lum, seed;

			function build() {
				var dpr = Math.min(devicePixelRatio || 1, 2);
				W = t.clientWidth;
				H = t.clientHeight;
				cv = document.createElement("canvas");
				cv.width = Math.round(W * dpr);
				cv.height = Math.round(H * dpr);
				t.appendChild(cv);
				x = cv.getContext("2d");
				x.setTransform(dpr, 0, 0, dpr, 0, 0);
				cols = Math.floor(W / CELL);
				rows = Math.floor(H / (CELL * 1.35));
				var s = document.createElement("canvas");
				s.width = cols;
				s.height = rows;
				var g = s.getContext("2d");
				g.drawImage(img, 0, 0, cols, rows);
				var d = g.getImageData(0, 0, cols, rows).data;
				lum = new Float32Array(cols * rows);
				seed = new Float32Array(cols * rows);
				var lo = 1,
					hi = 0;
				for (var i = 0; i < cols * rows; i++) {
					lum[i] = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255;
					seed[i] = Math.random();
					lo = Math.min(lo, lum[i]);
					hi = Math.max(hi, lum[i])
				}
				for (var i = 0; i < cols * rows; i++) lum[i] = (lum[i] - lo) / Math.max(.05, hi - lo)
			}

			function draw(now) {
				var e = (now - t0) / 1000,
					k = on ? clamp(e / .55, 0, 1) : clamp(1 - e / .4, 0, 1);
				x.clearRect(0, 0, W, H);
				x.fillStyle = "rgba(17,17,17," + (.94 * k) + ")";
				x.fillRect(0, 0, W, H);
				x.font = '500 ' + (CELL * 1.3).toFixed(1) + 'px "JetBrains Mono",monospace';
				x.textAlign = "center";
				x.textBaseline = "middle";
				var cw = W / cols,
					ch = H / rows,
					R = Math.hypot(W, H) * k * 1.15,
					cx = px * W,
					cy = py * H;
				for (var j = 0; j < rows; j++)
					for (var i = 0; i < cols; i++) {
						var n = j * cols + i,
							X = (i + .5) * cw,
							Y = (j + .5) * ch;
						if (Math.hypot(X - cx, Y - cy) > R) continue;
						var L = lum[n];
						var bit = (L > .5) ^ (Math.floor(e * 9 + seed[n] * 20) % 7 === 0) ? "1" : "0";
						x.globalAlpha = Math.min(1, .08 + L * L * 1.1);
						x.fillStyle = "#F4F3EE";
						if (seed[n] > .985) x.fillStyle = "#FF6A3D";
						x.fillText(bit, X, Y)
					}
				x.globalAlpha = 1;
				if (on || k > 0) raf = requestAnimationFrame(draw);
				else {
					raf = 0;
					t.classList.remove("bin")
				}
			}
			t.addEventListener("pointerenter", function(ev) {
				if (!cv) build();
				var r = t.getBoundingClientRect();
				px = (ev.clientX - r.left) / r.width;
				py = (ev.clientY - r.top) / r.height;
				on = true;
				t0 = performance.now();
				t.classList.add("bin");
				if (!raf) raf = requestAnimationFrame(draw)
			});
			t.addEventListener("pointermove", function(ev) {
				var r = t.getBoundingClientRect();
				px = (ev.clientX - r.left) / r.width;
				py = (ev.clientY - r.top) / r.height
			});
			t.addEventListener("pointerleave", function() {
				on = false;
				t0 = performance.now();
				if (!raf) raf = requestAnimationFrame(draw)
			});
		});
	})();
	/* how: vertical scroll moves the row sideways; each picture drifts inside its frame */
	(function() {
		var sec = document.getElementById("walk"),
			tr = document.getElementById("track"),
			cards = [].slice.call(tr.children);

		function size() {
			if (RM) {
				sec.style.height = "";
				return
			}
			var dist = tr.scrollWidth - innerWidth;
			sec.style.height = (innerHeight + Math.max(0, dist) / .78) + "px"
		}

		function onS() {
			if (RM) return;
			var r = sec.getBoundingClientRect(),
				dist = tr.scrollWidth - innerWidth,
				q = clamp(-r.top / (r.height - innerHeight), 0, 1);
			tr.style.transform = "translate3d(" + (-q * dist).toFixed(1) + "px,0,0)";
			cards.forEach(function(c) {
				var b = c.getBoundingClientRect();
				if (b.left < innerWidth * .92) c.classList.add("seen");
				var k = clamp((b.left + b.width / 2 - innerWidth / 2) / innerWidth, -1, 1);
				c.querySelector("img").style.setProperty("--px", (k * -36).toFixed(1) + "px")
			})
		}
		size();
		window.addEventListener("resize", function() {
			size();
			onS()
		});
		window.addEventListener("scroll", onS, {
			passive: true
		});
		onS();
		if (document.fonts && document.fonts.ready) document.fonts.ready.then(function() {
			size();
			onS()
		});
	})();
	/* why: the chapter nearest the middle is the one on */
	(function() {
		var sec = document.getElementById("why"),
			items = [].slice.call(sec.querySelectorAll(".item")),
			bgs = [].slice.call(sec.querySelectorAll(".bgstk img")),
			lis = [].slice.call(document.querySelectorAll("#whylist li")),
			num = document.getElementById("whynum"),
			h3 = document.getElementById("whyh3"),
			p = document.getElementById("whyp"),
			rail = document.getElementById("whyrail"),
			pg = document.getElementById("whypg");
		var CH = [
				["A card for just", "one person.", "One card for one person with a few words of your own on top. It works just as well when that person is you."],
				["We buy unused", "cards back.", "The card you will never spend is still worth something. Tell us the name and the value and we make you one offer that we pay when you accept."],
				["Buy and sell in", "the one place.", "Every name sits in one place in pounds, euros or dollars. You buy here and you sell here so there is only one shop to remember."],
				["See the price", "before you pay.", "You see the full price before you pay and the code goes to the inbox you choose. If anything goes wrong a real person picks up."]
			],
			cur = -1;
		items.forEach(function(it) {
			rail.appendChild(it.querySelector(".thumb").cloneNode(true))
		});

		function col() {
			var d = document.createElement("span");
			d.className = "dg";
			d.innerHTML = "<span>" + "0123456789".split("").map(function(n) {
				return "<b>" + n + "</b>"
			}).join("") + "</span>";
			return d
		}
		var d0 = col(),
			d1 = col();
		num.appendChild(d0);
		num.appendChild(d1);

		function set(i) {
			if (i === cur) return;
			cur = i;
			items.forEach(function(it, k) {
				it.classList.toggle("on", k === i)
			});
			bgs.forEach(function(b, k) {
				b.classList.toggle("active", k === i)
			});
			lis.forEach(function(l, k) {
				l.classList.toggle("on", k === i)
			});
			var s = String(i + 1);
			d0.firstChild.style.setProperty("--n", "0");
			d1.firstChild.style.setProperty("--n", s);
			pg.textContent = (i + 1) + " / " + items.length;
			h3.classList.remove("on");
			p.style.opacity = 0;
			setTimeout(function() {
				h3.children[0].firstChild.textContent = CH[i][0];
				h3.children[1].firstChild.textContent = CH[i][1];
				p.textContent = CH[i][2];
				void h3.offsetWidth;
				h3.classList.add("on");
				p.style.opacity = 1
			}, RM ? 0 : 260)
		}

		function onS() {
			if (innerWidth <= 900) return;
			var mid = innerHeight / 2,
				best = 0,
				bd = 1e9;
			items.forEach(function(it, k) {
				var r = it.getBoundingClientRect(),
					d = Math.abs(r.top + r.height / 2 - mid);
				if (d < bd) {
					bd = d;
					best = k
				}
			});
			set(best)
		}
		lis.forEach(function(l, k) {
			l.addEventListener("click", function() {
				if (innerWidth <= 900) {
					rail.scrollTo({
						left: rail.children[k].offsetLeft - 24,
						behavior: "smooth"
					});
					return
				}
				var r = items[k].getBoundingClientRect();
				window.scrollTo({
					top: scrollY + r.top,
					behavior: RM ? "auto" : "smooth"
				})
			})
		});
		rail.addEventListener("scroll", function() {
			var k = Math.round(rail.scrollLeft / rail.children[0].offsetWidth);
			set(clamp(k, 0, items.length - 1))
		}, {
			passive: true
		});
		document.getElementById("whypager").addEventListener("click", function(e) {
			var b = e.target.closest("button");
			if (!b) return;
			var k = clamp(cur + +b.dataset.d, 0, items.length - 1);
			rail.scrollTo({
				left: rail.children[k].offsetLeft - 24,
				behavior: "smooth"
			})
		});
		window.addEventListener("scroll", onS, {
			passive: true
		});
		window.addEventListener("resize", onS);
		set(0);
		onS();
	})();
	/* faq: the questions fade as they leave the middle of the screen */
	(function() {
		var qs = [].slice.call(document.querySelectorAll("#faqlist .q"));
		if (RM) return;

		function onS() {
			var top = innerHeight * .22,
				span = innerHeight * .5;
			qs.forEach(function(q) {
				var r = q.getBoundingClientRect(),
					d = r.top + r.height / 2 - top;
				q.style.setProperty("--fo", String(clamp(1 - Math.max(0, d) / span, 0, 1)))
			})
		}
		window.addEventListener("scroll", onS, {
			passive: true
		});
		window.addEventListener("resize", onS);
		onS();
	})();
	/* closing: their name, your words, cards in layered parallax (v2.3) */
	(function() {
		var sec = document.getElementById("closing");
		if (!sec) return;
		var B = {};
		(window.GG_BRANDS || []).forEach(function(b) {
			B[b.n] = b
		});

		function card(b) {
			var nm = b.n.replace(/&/g, "&amp;");
			return '<div class="gcd ga" style="--bc:' + b.c + ';--bt:' + b.t + ';--gm:' + GG_GM(b.c) + '"><svg class="gg" viewBox="0 0 64 64" aria-hidden="true"><path d="M55.75 46.84A28 28 0 1 1 55.75 17.16" stroke-width="7" stroke-linecap="round" stroke="currentColor" fill="none"/><path d="M60.5 28.5H37.5a3.5 3.5 0 0 0 0 7H60.5a3.5 3.5 0 0 0 0-7Z" fill="#FF6A3D"/></svg><div class="mid"><svg class="lgo" viewBox="0 0 24 24" role="img" aria-label="' + nm + '"><path d="' + b.l + '" fill="currentColor"/></svg></div><div class="row"><span>Gift card</span><b>' + b.v + '</b></div><div class="gl2"></div></div>'
		}
		var cs = [].slice.call(sec.querySelectorAll(".cl-c")),
			hero = sec.querySelector(".cl-c.hero"),
			title = sec.querySelector(".cl-t");
		cs.forEach(function(el) {
			var b = B[el.dataset.b];
			if (b) el.innerHTML = '<div class="fl">' + card(b) + '</div>';
			el._d = parseFloat(el.dataset.d) || .5
		});
		new IntersectionObserver(function(es) {
			if (es[0].isIntersecting) {
				sec.classList.add("in")
			}
		}, {
			threshold: .25
		}).observe(sec);
		var vis = false,
			mx = 0,
			my = 0,
			tx = 0,
			ty = 0;
		new IntersectionObserver(function(es) {
			vis = es[0].isIntersecting;
			if (vis) requestAnimationFrame(tick)
		}, {
			rootMargin: "200px"
		}).observe(sec);
		sec.addEventListener("pointermove", function(e) {
			var r = sec.getBoundingClientRect();
			mx = (e.clientX - r.left) / r.width - .5;
			my = (e.clientY - r.top) / r.height - .5
		});
		sec.addEventListener("pointerleave", function() {
			mx = 0;
			my = 0
		});

		function tick() {
			if (!vis) return;
			var r = sec.getBoundingClientRect(),
				p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height))),
				c = p - .5,
				k = RM ? 0 : 1;
			tx += (mx - tx) * .08;
			ty += (my - ty) * .08;
			var sm = innerWidth < 761 ? .5 : 1;
			cs.forEach(function(el, i) {
				var d = el._d,
					dir = i % 2 ? 1 : -1;
				el.style.setProperty("--py", (-c * d * 300 * sm * k).toFixed(1) + "px");
				el.style.setProperty("--px", ((c * d * 40 * dir + tx * d * 30) * sm * k).toFixed(1) + "px");
				el.style.setProperty("--pr", (c * d * 16 * dir * k).toFixed(2) + "deg")
			});
			if (hero) {
				hero.style.setProperty("--tx", (-ty * 16 * k).toFixed(2) + "deg");
				hero.style.setProperty("--ty", (tx * 20 * k).toFixed(2) + "deg")
			}
			if (hero) {
				var q = RM ? 1 : Math.max(0, Math.min(1, (innerHeight * .95 - r.top) / (innerHeight * .55)));
				q = 1 - Math.pow(1 - q, 3);
				hero.style.setProperty("--r", (6 + (-18 - 6) * q).toFixed(2) + "deg")
			}
			title.style.setProperty("--py", (-c * 70 * sm * k).toFixed(1) + "px");
			requestAnimationFrame(tick)
		}
	})();
	/* costs less (v2.9) */
	(function() {
		var B = {};
		(window.GG_BRANDS || []).forEach(function(b) {
			B[b.n] = b
		});
		document.querySelectorAll(".cs-card").forEach(function(el) {
			var b = B[el.dataset.b];
			if (!b) return;
			var nm = b.n.replace(/&/g, "&amp;");
			el.innerHTML = '<div class="gcd ga" style="--bc:' + b.c + ';--bt:' + b.t + ';--gm:' + GG_GM(b.c) + '"><svg class="gg" viewBox="0 0 64 64" aria-hidden="true"><path d="M55.75 46.84A28 28 0 1 1 55.75 17.16" stroke-width="7" stroke-linecap="round" stroke="currentColor" fill="none"/><path d="M60.5 28.5H37.5a3.5 3.5 0 0 0 0 7H60.5a3.5 3.5 0 0 0 0-7Z" fill="#FF6A3D"/></svg><div class="mid"><svg class="lgo" viewBox="0 0 24 24" role="img" aria-label="' + nm + '"><path d="' + b.l + '" fill="currentColor"/></svg></div><div class="row"><span>Gift card</span><b>' + b.v + '</b></div></div>'
		})
	})();
	/* glyph seam into the dark */
	(function() {
		var TXT = "GIFTERGATEWAY · EVERY NAME · ONE CALL · GBP £ · EUR € · USD $ · BUY ONE · SEND ONE · SELL ONE · IN THEIR INBOX · A FEW WORDS · SPENT IN FULL · ";
		var COL = {
				paper: "#E9E9E9",
				dark: "#1D1D1D",
				foot: "#121212"
			},
			CELL = 14,
			CW = 7.7;

		function hash(a, b, c) {
			var r = Math.imul(a, 0x466f45d) ^ Math.imul(b, 0x127409f) ^ Math.imul(c, 0x4f9ffb7);
			r = Math.imul(r ^ r >>> 16, 0x85ebca6b);
			r = Math.imul(r ^ r >>> 13, 0xc2b2ae35);
			return ((r ^ r >>> 16) >>> 0) / 4294967296
		}

		function sm(t) {
			return t * t * (3 - 2 * t)
		}

		function noise(x, y, s) {
			var xi = Math.floor(x),
				yi = Math.floor(y),
				fx = sm(x - xi),
				fy = sm(y - yi);
			var a = hash(xi, yi, s),
				b = hash(xi + 1, yi, s),
				c = hash(xi, yi + 1, s),
				d = hash(xi + 1, yi + 1, s);
			return (a + (b - a) * fx) + ((c + (d - c) * fx) - (a + (b - a) * fx)) * fy
		}
		document.querySelectorAll(".seam").forEach(function(el) {
			var cv = el.querySelector("canvas"),
				w = 0,
				last = -1,
				vis = false,
				seed = 7;

			function draw(prog) {
				var dpr = Math.min(devicePixelRatio || 1, 2),
					W = el.clientWidth,
					Hh = 168;
				if (w !== W) {
					w = W;
					cv.width = Math.round(W * dpr);
					cv.height = Math.round(Hh * dpr)
				}
				var x = cv.getContext("2d");
				x.setTransform(dpr, 0, 0, dpr, 0, 0);
				x.clearRect(0, 0, W, Hh);
				var cols = Math.ceil(W / CW),
					rows = Hh / CELL,
					mid = rows / 2 + (.5 - prog) * .26 * rows * 2;
				x.font = '500 10.4px "JetBrains Mono",monospace';
				x.textAlign = "center";
				x.textBaseline = "middle";
				x.fillStyle = COL[el.dataset.from];
				x.fillRect(0, 0, W, Hh);
				for (var c = 0; c < cols; c++) {
					var m = mid + (noise(c * .045 + prog * .4, 0, seed) - .5) * 2 * .07 * rows + (noise(c * .12, 1, seed + 1) - .5) * 2 * .04 * rows + (noise(c * .33, 2, seed + 2) - .5) * 2 * .02 * rows;
					for (var r = 0; r < rows; r++) {
						var d = r + .5 - m,
							below = d > 0,
							ad = Math.abs(d),
							n1 = noise(c * .09, r * .8, seed + 3) * .86 + hash(c, r, seed + 4) * .14,
							n2 = noise(c * .2, r, seed + 6) * .8 + hash(c, r, seed + 7) * .2;
						var flip = ad < -1.1 * Math.log(Math.max(.01, 1 - n1)) * .42,
							dust = !flip && ad < -1.4 * Math.log(Math.max(.01, n2)) * 2.2,
							ch = TXT[(c + Math.floor(hash(r, 0, seed + 5) * TXT.length)) % TXT.length],
							other = el.dataset.ink || (below ? el.dataset.from : el.dataset.to);
						if (below) {
							x.fillStyle = COL[el.dataset.to];
							x.fillRect(c * CW, r * CELL, CW + .5, CELL + .5)
						}
						if (flip) {
							if (ch !== " " && hash(c, r, seed + 8) < (el.dataset.ink ? .34 : .82)) {
								x.fillStyle = COL[other];
								x.fillRect(c * CW, r * CELL, CW + .5, CELL + .5)
							}
						} else if (dust && ch !== " ") {
							x.globalAlpha = .12 + Math.max(0, 1 - ad / 7) * .6;
							x.fillStyle = COL[other];
							x.fillText(ch, c * CW + CW / 2, r * CELL + CELL * .58);
							x.globalAlpha = 1
						}
					}
				}
			}

			function upd() {
				var r = el.getBoundingClientRect(),
					p = clamp((innerHeight - r.top) / innerHeight, 0, 1),
					k = Math.round(p * 60);
				if (k === last && w === el.clientWidth) return;
				last = k;
				draw(p)
			}
			new IntersectionObserver(function(es) {
				vis = es[0].isIntersecting;
				if (vis) upd()
			}, {
				rootMargin: "400px 0px"
			}).observe(el);
			window.addEventListener("scroll", function() {
				if (vis) upd()
			}, {
				passive: true
			});
			window.addEventListener("resize", function() {
				last = -1;
				if (vis) upd()
			});
			if (document.fonts && document.fonts.ready) document.fonts.ready.then(function() {
				last = -1;
				upd()
			})
		});
	})();
	/* faq */
	document.querySelectorAll(".q button").forEach(function(b) {
		b.addEventListener("click", function() {
			var q = b.parentNode,
				o = q.classList.toggle("open");
			b.setAttribute("aria-expanded", o ? "true" : "false")
		})
	});
	/* minimap */
	(function() {
		var ftEl = document.getElementById("ft"),
			sideEl = document.querySelector(".side");
		new IntersectionObserver(function(es) {
			var on = es[0].isIntersecting;
			sideEl.style.opacity = on ? 0 : 1;
			sideEl.style.pointerEvents = on ? "none" : "";
			document.getElementById("mm").style.visibility = on ? "hidden" : ""
		}, {
			threshold: .15
		}).observe(ftEl);
		var mm = document.getElementById("mm"),
			cv = mm.querySelector("canvas"),
			x = cv.getContext("2d"),
			W = 56,
			items = [],
			sc = 1;

		function measure() {
			var Hd = document.documentElement.scrollHeight;
			sc = W / innerWidth;
			cv.width = W;
			cv.height = Math.round(Hd * sc);
			items = [];
			document.querySelectorAll("[data-mm],.hero-wrap").forEach(function(s) {
				var r = s.getBoundingClientRect();
				items.push({
					y: (r.top + scrollY) * sc,
					h: r.height * sc,
					c: s.dataset.mm === "dark" || s.classList.contains("hero-wrap") ? "#262626" : "#dcdbd6"
				})
			});
			document.querySelectorAll("main h2,.hero-wrap h1,#track,.why .item.on .thumb,#disc").forEach(function(e) {
				var r = e.getBoundingClientRect();
				items.push({
					y: (r.top + scrollY) * sc,
					h: Math.max(1, r.height * sc),
					x: Math.max(0, r.left * sc),
					w: Math.min(W, r.width * sc),
					c: "rgba(128,128,120,.55)",
					t: true
				})
			})
		}

		function draw() {
			x.clearRect(0, 0, W, cv.height);
			items.forEach(function(i) {
				x.fillStyle = i.c;
				if (i.t) x.fillRect(i.x, i.y, i.w, i.h);
				else x.fillRect(0, i.y, W, i.h)
			});
			x.strokeStyle = "#FF6A3D";
			x.lineWidth = 1;
			x.strokeRect(.5, scrollY * sc + .5, W - 1, innerHeight * sc - 1);
			var vh = Math.min(cv.height, 120),
				off = clamp(scrollY * sc - vh / 2 + innerHeight * sc / 2, 0, Math.max(0, cv.height - vh));
			cv.style.transform = "translateY(-" + off + "px)";
			mm.style.height = vh + "px"
		}
		window.addEventListener("scroll", function() {
			draw();
			mm.classList.toggle("on", scrollY > innerHeight * .9)
		}, {
			passive: true
		});
		window.addEventListener("resize", function() {
			measure();
			draw()
		});
		setTimeout(function() {
			measure();
			draw()
		}, 900);
	})();

	o1.start();
	window.gg = {
		option: OPTION,
		dive: function(v) {
			if (v !== undefined) o1.dive(clamp(+v || 0, 0, 1));
			return o1.st.p
		}
	};
})();

/* v3.5 preloader (option 2) and ticket buttons (option 5) */
(function() {
	function bez(x1, y1, x2, y2) {
		function a(p, q) {
			return 1 - 3 * q + 3 * p
		}

		function b(p, q) {
			return 3 * q - 6 * p
		}

		function c(p) {
			return 3 * p
		}

		function f(t, p, q) {
			return ((a(p, q) * t + b(p, q)) * t + c(p)) * t
		}

		function d(t, p, q) {
			return 3 * a(p, q) * t * t + 2 * b(p, q) * t + c(p)
		}
		return function(x) {
			if (x <= 0) return 0;
			if (x >= 1) return 1;
			var t = x;
			for (var i = 0; i < 8; i++) {
				var e = f(t, x1, x2) - x,
					s = d(t, x1, x2);
				if (Math.abs(e) < 1e-6 || Math.abs(s) < 1e-6) break;
				t -= e / s
			}
			return f(t, y1, y2)
		}
	}
	var INOUT = bez(.76, 0, .24, 1),
		OUT = bez(.87, 0, .13, 1),
		QIN = bez(.7, 0, .84, 0);

	function cl(v) {
		return Math.max(0, Math.min(1, v))
	}

	function tween(ms, fn, ef) {
		return new Promise(function(res) {
			var t0 = performance.now();
			(function f(n) {
				var t = cl((n - t0) / ms);
				fn(ef ? ef(t) : t);
				if (t < 1) requestAnimationFrame(f);
				else res()
			})(t0)
		})
	}

	function wait(ms) {
		return new Promise(function(r) {
			setTimeout(r, ms)
		})
	}
	var pl = document.getElementById("ggpl"),
		hero = document.querySelector(".o1");

	function done() {
		pl.classList.add("done");
		document.documentElement.classList.remove("ggpl-lock");
		window.dispatchEvent(new Event("ggpre:done"))
	}
	if (pl.classList.contains("done")) {
		hero && hero.classList.add("in");
		window.dispatchEvent(new Event("ggpre:done"))
	} else(async function() {
		var l = document.getElementById("ggql"),
			r = document.getElementById("ggqr"),
			n = document.getElementById("ggqn");
		scrollTo(0, 0);
		await wait(250);
		await tween(2000, function(v) {
			n.textContent = String(Math.round(v * 100)).padStart(3, "0");
			pl.style.setProperty("--q", v.toFixed(4))
		}, INOUT);
		await wait(450);
		tween(650, function(t) {
			n.style.transform = "translateY(" + (-t * 105) + "%)"
		}, QIN);
		await wait(380);
		wait(300).then(function() {
			window.gg.nav.reveal()
		});
		wait(150).then(function() {
			hero && hero.classList.add("in")
		});
		await tween(1100, function(t) {
			l.style.transform = "translateY(" + (-t * 101) + "%)";
			r.style.transform = "translateX(" + (t * 101) + "%)"
		}, OUT);
		done();
	})();
	/* ticket buttons on every chip */
	var AR = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

	function ground(el) {
		var p = el.parentElement;
		while (p) {
			var c = getComputedStyle(p).backgroundColor;
			if (c && c !== "transparent" && !/rgba\(\d+, \d+, \d+, 0\)/.test(c)) return c;
			p = p.parentElement
		}
		return getComputedStyle(document.body).backgroundColor
	}
	document.querySelectorAll(".chip").forEach(function(b) {
		b.insertAdjacentHTML("afterbegin", '<span class="tfx"><span class="stub"></span><span class="tear"></span></span>');
		b.insertAdjacentHTML("beforeend", '<span class="nt t"></span><span class="nt u"></span>' + AR);
		b.addEventListener("pointerenter", function() {
			b.style.setProperty("--gr", ground(b));
			b.classList.add("h")
		});
		b.addEventListener("pointerleave", function() {
			b.classList.remove("h")
		});
		b.addEventListener("focus", function() {
			b.style.setProperty("--gr", ground(b));
			b.classList.add("h")
		});
		b.addEventListener("blur", function() {
			b.classList.remove("h")
		});
	});
})();