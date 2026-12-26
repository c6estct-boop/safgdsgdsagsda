<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>S Y V E X</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">

    <style>
        :root {
            --primary-color: #f4f9ff;
            --accent-color: #8ec5ff;
            --accent-light: #e0f2fe;
            --accent-glow: rgba(125, 211, 252, 0.45);
            --glass-bg: rgba(12, 18, 28, 0.46);
            --glass-border: rgba(186, 230, 253, 0.2);
            --blur-amount: 20px;
            --mouse-x: 50%;
            --mouse-y: 50%;
            --glow-opacity: 0;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
            font-family: 'Inter', sans-serif;
            background-color: #050912;
            color: var(--primary-color);
            height: 100vh;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            perspective: 1100px;
            cursor: url('m.png'), auto;
            user-select: none;
        }

        a, button, #enter-screen, #mute-btn, #play-btn, .discord-badge, .progress-bar, .tech-chip {
            cursor: url('m.png'), pointer !important;
        }

        #enter-screen {
            position: fixed;
            inset: 0;
            background: rgba(5, 9, 18, 0.92);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 10px;
            z-index: 9999;
            transition: opacity 0.8s ease, visibility 0.8s ease;
        }

        #enter-screen.fade-out {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
        }

        .enter-text {
            font-family: 'Poppins', sans-serif;
            font-size: 1.15rem;
            font-weight: 500;
            letter-spacing: 3px;
            text-transform: lowercase;
            color: var(--accent-light);
            text-shadow: 0 0 18px var(--accent-glow);
            animation: pulse 2.2s ease-in-out infinite;
        }

        #bg-video {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: -3;
            transform: scale(1.08);
            transition: transform 0.12s ease-out;
            filter: brightness(0.72) saturate(1.1) hue-rotate(8deg);
        }

        .overlay {
            position: fixed;
            inset: 0;
            background:
                radial-gradient(circle at center, rgba(125, 211, 252, 0.12) 0%, rgba(4, 10, 22, 0.48) 58%, rgba(2, 6, 14, 0.82) 100%);
            z-index: -2;
            pointer-events: none;
        }

        #snow-canvas {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            z-index: 5;
            pointer-events: none;
        }

        #mute-btn {
            position: fixed;
            top: 22px;
            left: 22px;
            background: rgba(15, 23, 42, 0.6);
            border: 1px solid var(--glass-border);
            color: var(--accent-light);
            width: 44px;
            height: 44px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 100;
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            transition: transform 0.2s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        #mute-btn:hover {
            transform: scale(1.08);
            background: rgba(125, 211, 252, 0.22);
            box-shadow: 0 0 18px var(--accent-glow);
        }

        .card {
            width: 720px;
            max-width: 93%;
            padding: 36px 38px 54px;
            background: var(--glass-bg);
            backdrop-filter: blur(var(--blur-amount));
            -webkit-backdrop-filter: blur(var(--blur-amount));
            border-radius: 28px;
            border: 1px solid var(--glass-border);
            box-shadow:
                inset 0 1px 0 rgba(224, 242, 254, 0.22),
                0 25px 60px rgba(0, 0, 0, 0.58),
                0 0 46px rgba(125, 211, 252, 0.14);
            position: relative;
            z-index: 10;
            display: none;
            align-items: center;
            gap: 30px;
            text-align: left;
            overflow: visible;
            transition: transform 0.12s ease-out;
            transform-style: preserve-3d;
            will-change: transform;
            animation: cardReveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Kart üstünde biriken kar katmanı */
        #card-snow-canvas {
            position: absolute;
            top: -22px;
            left: 10px;
            width: calc(100% - 20px);
            height: 46px;
            pointer-events: none;
            z-index: 20;
            filter: drop-shadow(0 2px 6px rgba(186, 230, 253, 0.45));
        }

        .card-glass-clip {
            position: absolute;
            inset: 0;
            border-radius: inherit;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        }

        .card-glass-clip::before {
            content: "";
            position: absolute;
            inset: 0;
            background: radial-gradient(
                360px circle at var(--mouse-x) var(--mouse-y),
                rgba(186, 230, 253, 0.22),
                rgba(125, 211, 252, 0.08) 38%,
                transparent 72%
            );
            opacity: var(--glow-opacity);
            transition: opacity 0.25s ease;
        }

        .card-glass-clip::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: inherit;
            padding: 1.5px;
            background: radial-gradient(
                320px circle at var(--mouse-x) var(--mouse-y),
                rgba(224, 242, 254, 0.85),
                rgba(125, 211, 252, 0.35) 35%,
                transparent 65%
            );
            -webkit-mask:
                linear-gradient(#fff 0 0) content-box,
                linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            opacity: var(--glow-opacity);
            transition: opacity 0.25s ease;
        }

        @keyframes cardReveal {
            from {
                opacity: 0;
                transform: translateY(22px) scale(0.96);
                filter: blur(8px);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
                filter: blur(0);
            }
        }

        .profile-wrapper {
            flex-shrink: 0;
            width: 146px;
            height: 146px;
            position: relative;
            z-index: 3;
            transform: translateZ(32px);
        }

        .profile-wrapper::before {
            content: "";
            position: absolute;
            inset: -4px;
            border-radius: 24px;
            background: linear-gradient(135deg, #e0f2fe, #7dd3fc, #38bdf8, #bae6fd);
            background-size: 250% 250%;
            animation: frostBorder 6s ease infinite;
            z-index: -1;
            filter: blur(11px);
            opacity: 0.65;
        }

        @keyframes frostBorder {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }

        .profile-img {
            width: 100%;
            height: 100%;
            border-radius: 20px;
            object-fit: cover;
            border: 1.5px solid rgba(224, 242, 254, 0.35);
            box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
        }

        .content-right {
            flex-grow: 1;
            min-width: 0;
            position: relative;
            z-index: 3;
            transform: translateZ(14px);
        }

        .name-container {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 6px;
        }

        .username {
            font-family: 'Poppins', sans-serif;
            font-size: 2.15rem;
            font-weight: 700;
            letter-spacing: 2px;
            background: linear-gradient(
                110deg,
                #ffffff 0%,
                #bae6fd 22%,
                #7dd3fc 45%,
                #f0f9ff 65%,
                #38bdf8 85%,
                #ffffff 100%
            );
            background-size: 260% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: iceShine 3.6s linear infinite, iceFloat 2.8s ease-in-out infinite;
            filter: drop-shadow(0 0 14px rgba(125, 211, 252, 0.45));
            position: relative;
            display: inline-flex;
            align-items: center;
            min-height: 2.5rem;
            line-height: 1.15;
        }

        @keyframes iceShine {
            to { background-position: 260% center; }
        }

        @keyframes iceFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-2px); }
        }

        .sparkle-container {
            position: absolute;
            inset: 0;
            pointer-events: none;
            overflow: visible;
            z-index: 2;
        }

        .sparkle {
            position: absolute;
            background: #e0f2fe;
            border-radius: 50%;
            pointer-events: none;
            box-shadow: 0 0 8px #ffffff, 0 0 14px #7dd3fc;
            animation: sparkle-anim 1.4s ease-out forwards;
        }

        @keyframes sparkle-anim {
            0% { transform: scale(0) rotate(0deg); opacity: 0; }
            30% { opacity: 1; }
            100% { transform: scale(1.1) rotate(180deg) translateY(-14px); opacity: 0; }
        }

        .discord-badge-pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background-color: #111214;
            border: 1px solid rgba(186, 230, 253, 0.16);
            border-radius: 9999px;
            padding: 5px 10px;
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
            z-index: 5;
        }

        .discord-badge {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 19px;
            height: 19px;
            transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .discord-badge svg {
            width: 100%;
            height: 100%;
            display: block;
        }

        .discord-badge:hover {
            transform: scale(1.24);
        }

        .discord-badge::before {
            content: attr(data-tooltip);
            position: absolute;
            bottom: calc(100% + 9px);
            left: 50%;
            transform: translateX(-50%) translateY(4px);
            background-color: #111214;
            color: #dbdee1;
            font-family: 'Inter', sans-serif;
            font-size: 0.72rem;
            font-weight: 600;
            white-space: nowrap;
            padding: 6px 10px;
            border-radius: 6px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 8px 18px rgba(0, 0, 0, 0.5);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s;
            z-index: 50;
        }

        .discord-badge::after {
            content: "";
            position: absolute;
            bottom: calc(100% + 3px);
            left: 50%;
            transform: translateX(-50%) translateY(4px);
            border-width: 5px;
            border-style: solid;
            border-color: #111214 transparent transparent transparent;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s;
            z-index: 50;
        }

        .discord-badge:hover::before,
        .discord-badge:hover::after {
            opacity: 1;
            visibility: visible;
            transform: translateX(-50%) translateY(0);
        }

        .bio-text {
            font-size: 0.94rem;
            color: rgba(224, 242, 254, 0.85);
            margin-bottom: 14px;
            min-height: 1.3em;
            letter-spacing: 0.4px;
        }

        .cursor {
            display: inline-block;
            width: 2px;
            height: 1em;
            background-color: var(--accent-color);
            margin-left: 3px;
            animation: blink 0.75s infinite;
            vertical-align: text-bottom;
        }

        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }

        .dev-section {
            margin-bottom: 16px;
        }

        .dev-title {
            font-family: 'Poppins', sans-serif;
            font-size: 0.82rem;
            font-weight: 600;
            letter-spacing: 0.6px;
            color: var(--accent-light);
            margin-bottom: 8px;
            text-shadow: 0 0 10px rgba(125, 211, 252, 0.35);
        }

        .tech-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }

        .tech-chip {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            font-family: 'Inter', sans-serif;
            font-size: 0.68rem;
            font-weight: 600;
            letter-spacing: 0.5px;
            padding: 5px 8px;
            border-radius: 8px;
            background: rgba(125, 211, 252, 0.08);
            border: 1px solid rgba(186, 230, 253, 0.2);
            color: #e0f2fe;
            transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), background 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }

        .tech-chip svg {
            width: 13px;
            height: 13px;
            flex-shrink: 0;
            transition: transform 0.2s ease;
        }

        .tech-chip:hover {
            transform: translateY(-4px) scale(1.06);
            background: rgba(125, 211, 252, 0.22);
            border-color: rgba(224, 242, 254, 0.65);
            box-shadow: 0 8px 18px rgba(125, 211, 252, 0.32);
        }

        .tech-chip:hover svg {
            transform: scale(1.18) rotate(-4deg);
        }

        .music-widget {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(186, 230, 253, 0.14);
            padding: 11px 14px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            gap: 13px;
            margin-bottom: 16px;
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        .album-art {
            width: 44px;
            height: 44px;
            border-radius: 10px;
            object-fit: cover;
            flex-shrink: 0;
            border: 1px solid rgba(186, 230, 253, 0.22);
        }

        .album-art.playing {
            border-radius: 50%;
            animation: spin 9s linear infinite;
        }

        .track-info {
            flex: 1;
            min-width: 0;
        }

        .track-name {
            font-weight: 600;
            font-size: 0.88rem;
            display: block;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .artist-name {
            font-size: 0.75rem;
            color: rgba(224, 242, 254, 0.58);
            display: block;
            margin-bottom: 6px;
        }

        .progress-wrap {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .progress-bar {
            flex: 1;
            height: 4px;
            background: rgba(255, 255, 255, 0.14);
            border-radius: 999px;
            overflow: hidden;
            position: relative;
        }

        .progress-fill {
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, #7dd3fc, #ffffff);
            border-radius: 999px;
            transition: width 0.15s linear;
        }

        .time-label {
            font-size: 0.68rem;
            color: rgba(224, 242, 254, 0.56);
            font-variant-numeric: tabular-nums;
            min-width: 28px;
            text-align: right;
        }

        .music-controls {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            background: rgba(125, 211, 252, 0.12);
            border: 1px solid rgba(186, 230, 253, 0.22);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: background 0.2s ease, transform 0.2s ease;
        }

        .music-controls:hover {
            background: rgba(125, 211, 252, 0.28);
            transform: scale(1.08);
        }

        .social-grid {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }

        .social-btn {
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(186, 230, 253, 0.14);
            border-radius: 11px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            text-decoration: none;
            font-size: 1.05rem;
            transition: transform 0.2s ease, background 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .social-btn:hover {
            transform: translateY(-3px);
            border-color: rgba(224, 242, 254, 0.55);
        }

        .social-btn img {
            width: 22px;
            height: 22px;
            object-fit: contain;
            border-radius: 5px;
        }

        .bottom-info {
            position: absolute;
            bottom: 18px;
            left: 26px;
            right: 26px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            pointer-events: none;
            z-index: 3;
            transform: translateZ(20px);
        }

        .view-count, .location-info {
            display: flex;
            align-items: center;
            gap: 7px;
            opacity: 0.78;
            transition: opacity 0.25s ease;
            pointer-events: auto;
        }

        .view-count:hover, .location-info:hover { opacity: 1; }

        .view-count i, .location-info i {
            color: var(--accent-color);
            font-size: 0.85rem;
            filter: drop-shadow(0 0 6px var(--accent-color));
        }

        .view-count span, .location-info span {
            font-size: 0.78rem;
            font-weight: 400;
            letter-spacing: 0.4px;
            font-family: 'Poppins', sans-serif;
            color: rgba(240, 249, 255, 0.9);
        }

        @media (max-width: 650px) {
            .card {
                flex-direction: column;
                text-align: center;
                padding: 30px 22px 58px;
                gap: 20px;
            }
            .profile-wrapper {
                width: 120px;
                height: 120px;
            }
            .name-container, .tech-grid, .social-grid {
                justify-content: center;
            }
            .music-widget {
                text-align: left;
            }
        }

        @keyframes pulse { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    </style>
</head>
<body>

    <div id="enter-screen">
        <div class="enter-text">click to enter...</div>
    </div>

    <div id="mute-btn" title="Sesi Aç / Kapat">
        <i class="fa-solid fa-volume-high" id="mute-icon"></i>
    </div>

    <video id="bg-video" src="v.mp4" autoplay loop muted playsinline></video>
    <div class="overlay"></div>
    <canvas id="snow-canvas"></canvas>

    <div class="card" id="main-card">
        <canvas id="card-snow-canvas"></canvas>
        <div class="card-glass-clip"></div>

        <div class="bottom-info">
            <div class="view-count">
                <i class="fa-solid fa-eye"></i>
                <span id="view-count">0</span>
            </div>
            <div class="location-info">
                <i class="fa-solid fa-location-dot"></i>
                <span>Antartika</span>
            </div>
        </div>

        <div class="profile-wrapper">
            <img alt="Profile" class="profile-img" id="profile-pic">
        </div>

        <div class="content-right">
            <div class="name-container">
                <h1 class="username" id="username">
                    <div class="sparkle-container" id="sparkle-container"></div>
                    <span>SYVEX</span>
                </h1>

                <div class="discord-badge-pill" aria-label="Discord Rozetleri">
                    <div class="discord-badge" data-tooltip="Game Time">
                        <svg viewBox="0 0 24 24" fill="none">
                            <defs>
                                <linearGradient id="gt-blade" x1="20" y1="4" x2="8" y2="16" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#FFF2A6"/>
                                    <stop offset="50%" stop-color="#FFCA28"/>
                                    <stop offset="100%" stop-color="#F57C00"/>
                                </linearGradient>
                            </defs>
                            <path d="M19.5 4.5L19 9L10.5 17.5L6.5 13.5L15 5L19.5 4.5Z" fill="url(#gt-blade)"/>
                            <path d="M5.2 12.2L11.8 18.8L10.4 20.2L3.8 13.6L5.2 12.2Z" fill="#E65100"/>
                            <path d="M7.5 16.5L4.5 19.5L3 18L6 15L7.5 16.5Z" fill="#FFB300"/>
                            <circle cx="4" cy="20" r="1.4" fill="#FFCA28"/>
                        </svg>
                    </div>

                    <div class="discord-badge" data-tooltip="Game Variety">
                        <svg viewBox="0 0 24 24" fill="none">
                            <defs>
                                <linearGradient id="gv-pad" x1="12" y1="6" x2="12" y2="19" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#FFE066"/>
                                    <stop offset="100%" stop-color="#F59E0B"/>
                                </linearGradient>
                            </defs>
                            <path d="M7 7H17C19.8 7 21.8 9.2 21.8 12.2C21.8 15.2 20.2 18.5 18 18.5C16.8 18.5 15.8 17 14.8 15.5H9.2C8.2 17 7.2 18.5 6 18.5C3.8 18.5 2.2 15.2 2.2 12.2C2.2 9.2 4.2 7 7 7Z" fill="url(#gv-pad)"/>
                            <path d="M8 10.5V14.5M6 12.5H10" stroke="#92400E" stroke-width="1.8" stroke-linecap="round"/>
                            <circle cx="15.5" cy="11.2" r="1.1" fill="#92400E"/>
                            <circle cx="17.5" cy="13.2" r="1.1" fill="#92400E"/>
                            <circle cx="12" cy="9.5" r="1" fill="#FFFBEB"/>
                        </svg>
                    </div>

                    <div class="discord-badge" data-tooltip="Streaming">
                        <svg viewBox="0 0 24 24" fill="none">
                            <rect x="2.5" y="4.5" width="19" height="12.5" rx="3" fill="#4ADE80"/>
                            <rect x="5" y="7" width="14" height="7.5" rx="1.5" fill="#16A34A"/>
                            <rect x="9" y="17" width="6" height="2" fill="#22C55E"/>
                            <rect x="7" y="19" width="10" height="1.8" rx="0.9" fill="#4ADE80"/>
                        </svg>
                    </div>

                    <div class="discord-badge" data-tooltip="HypeSquad Balance">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L22 12L12 22L2 12L12 2Z" fill="#45DDC0"/>
                            <path d="M7.2 10.8L12 15.6L16.8 10.8L15.1 9.1L12 12.2L8.9 9.1L7.2 10.8Z" fill="#111214"/>
                        </svg>
                    </div>

                    <div class="discord-badge" data-tooltip="Completed a Quest">
                        <svg viewBox="0 0 24 24" fill="none">
                            <defs>
                                <linearGradient id="quest-grad" x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stop-color="#C7D2FE"/>
                                    <stop offset="100%" stop-color="#8B5CF6"/>
                                </linearGradient>
                            </defs>
                            <path d="M9.5 19.5C6.2 18.2 4 15 4 11.2C4 7.8 5.8 5 8.5 3.6C8.1 5.6 8.3 7.5 9.2 9.1C7.8 8.3 6.8 8.2 6.8 8.2C6.8 10 7.6 11.6 8.9 12.7C7.5 12.3 6.5 12.5 6.5 12.5C7 14.3 8.2 15.8 9.8 16.6C8.7 16.9 7.8 17.5 7.8 17.5C8.5 18.4 9.5 19 10.6 19.3L9.5 19.5Z" fill="url(#quest-grad)"/>
                            <path d="M14.5 19.5C17.8 18.2 20 15 20 11.2C20 7.8 18.2 5 15.5 3.6C15.9 5.6 15.7 7.5 14.8 9.1C16.2 8.3 17.2 8.2 17.2 8.2C17.2 10 16.4 11.6 15.1 12.7C16.5 12.3 17.5 12.5 17.5 12.5C17 14.3 15.8 15.8 14.2 16.6C15.3 16.9 16.2 17.5 16.2 17.5C15.5 18.4 14.5 19 13.4 19.3L14.5 19.5Z" fill="url(#quest-grad)"/>
                            <path d="M10 19.8L12 18.4L14 19.8L13.1 21.2L12 20.4L10.9 21.2L10 19.8Z" fill="#7C3AED"/>
                        </svg>
                    </div>
                </div>
            </div>

            <div class="bio-text">
                <span id="typewriter"></span><span class="cursor"></span>
            </div>

            <div class="dev-section">
                <div class="dev-title">Developer.</div>
                <div class="tech-grid">
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M12 2L21 7.2V16.8L12 22L3 16.8V7.2L12 2Z" fill="#00599C"/><path d="M10.5 12H8.5M9.5 11V13M16.5 12H14.5M15.5 11V13" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>
                        C++
                    </span>
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M12 2L21 7.2V16.8L12 22L3 16.8V7.2L12 2Z" fill="#68217A"/><circle cx="12" cy="12" r="4.5" stroke="#fff" stroke-width="1.8"/></svg>
                        C#
                    </span>
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#DEA584" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#DEA584"/></svg>
                        RUST
                    </span>
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="10" height="7" rx="2.5" fill="#3776AB"/><rect x="10" y="13" width="10" height="7" rx="2.5" fill="#FFD43B"/></svg>
                        PYTHON
                    </span>
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M8 17C8 19.2 16 19.2 16 17M10 14C10 15.5 14 15.5 14 14M12 5C13.5 7 10.5 9 12 11.5" stroke="#F89820" stroke-width="2" stroke-linecap="round"/></svg>
                        JAVA
                    </span>
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E"/><path d="M15.5 16.5C15.5 17.8 14.4 18.5 13 18.5M10 11.5V16.8C10 17.9 9.2 18.5 8.2 18.5" stroke="#111" stroke-width="2" stroke-linecap="round"/></svg>
                        JAVASCRIPT
                    </span>
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M4 4L5.6 19.5L12 21.5L18.4 19.5L20 4H4Z" fill="#E34F26"/><path d="M8.5 9.5H15.5L15 16L12 17L9 16" stroke="#fff" stroke-width="1.6"/></svg>
                        HTML
                    </span>
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E"/><text x="12" y="15.5" text-anchor="middle" font-size="9" font-weight="800" fill="#111">JS</text></svg>
                        JS
                    </span>
                    <span class="tech-chip">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M4 4L5.6 19.5L12 21.5L18.4 19.5L20 4H4Z" fill="#1572B6"/><path d="M8.5 9.5H15.5L14.8 16L12 17L9.2 16" stroke="#fff" stroke-width="1.6"/></svg>
                        CSS
                    </span>
                </div>
            </div>

            <div class="music-widget">
                <img alt="Album Art" class="album-art" id="album-art">
                <div class="track-info">
                    <span class="track-name" id="track-name"></span>
                    <span class="artist-name" id="artist-name"></span>
                    <div class="progress-wrap">
                        <div class="progress-bar" id="progress-bar">
                            <div class="progress-fill" id="progress-fill"></div>
                        </div>
                        <span class="time-label" id="time-label">0:00</span>
                    </div>
                </div>
                <div class="music-controls" id="play-btn">
                    <i class="fa-solid fa-play" id="play-icon" style="font-size: 0.8rem;"></i>
                </div>
            </div>

            <div class="social-grid" id="social-container"></div>
        </div>
    </div>

    <audio id="audio-player" loop></audio>

    <script src="a.js"></script>
    <script>
        const kullaniciAyarlari = {
            sekmeYazisi: "SYVEX",
            bioMetni: "discord.gg/pzNVnyTvqz",
            profilResmi: "s5.gif",
            muzik: {
                dosyaLinki: "s5.mp3",
                sarkiAdi: "Nightcrawler",
                sanatci: "fam0uz",
                kapakResmi: "s5.png"
            },
            sosyalMedya: [
                { ikon: "fa-brands fa-discord", link: "https://discord.gg/pzNVnyTvqz", renk: "#5865F2" },
                { ikon: "fa-brands fa-telegram", link: "https://t.me/syvex", renk: "#26A5E4" },
                { ikon: "fa-brands fa-github", link: "https://github.com/syvex", renk: "#ffffff" },
                { ozelResim: "a.png", useJsLink: true, link: "https://discord.com/users/1541054427996094575", renk: "#7dd3fc" }
            ]
        };

        const enterScreen = document.getElementById("enter-screen");
        const mainCard = document.getElementById("main-card");
        const bgVideo = document.getElementById("bg-video");
        const audio = document.getElementById("audio-player");
        const muteBtn = document.getElementById("mute-btn");
        const muteIcon = document.getElementById("mute-icon");
        const playBtn = document.getElementById("play-btn");
        const playIcon = document.getElementById("play-icon");
        const albumArt = document.getElementById("album-art");
        const progressBar = document.getElementById("progress-bar");
        const progressFill = document.getElementById("progress-fill");
        const timeLabel = document.getElementById("time-label");

        let cardSnowApi = null;

        function formatTime(sec) {
            if (!Number.isFinite(sec)) return "0:00";
            const m = Math.floor(sec / 60);
            const s = Math.floor(sec % 60);
            return `${m}:${s < 10 ? "0" : ""}${s}`;
        }

        function startTabTitleLoop() {
            const chars = kullaniciAyarlari.sekmeYazisi.split("");
            let count = chars.length;
            let deleting = true;

            function formatSpaced(n) {
                return chars.slice(0, n).join(" ");
            }

            document.title = formatSpaced(count);

            function step() {
                if (deleting) {
                    if (count > 1) {
                        count--;
                        document.title = formatSpaced(count);
                        setTimeout(step, 260);
                    } else {
                        deleting = false;
                        setTimeout(step, 450);
                    }
                } else {
                    if (count < chars.length) {
                        count++;
                        document.title = formatSpaced(count);
                        setTimeout(step, 260);
                    } else {
                        deleting = true;
                        setTimeout(step, 1200);
                    }
                }
            }

            setTimeout(step, 1000);
        }

        function setupTypewriter() {
            const el = document.getElementById("typewriter");
            const text = kullaniciAyarlari.bioMetni;
            let i = 0;
            let isDeleting = false;

            function type() {
                if (isDeleting) {
                    el.textContent = text.substring(0, i - 1);
                    i--;
                } else {
                    el.textContent = text.substring(0, i + 1);
                    i++;
                }

                let speed = isDeleting ? 45 : 95;
                if (!isDeleting && i === text.length) {
                    isDeleting = true;
                    speed = 2200;
                } else if (isDeleting && i === 0) {
                    isDeleting = false;
                    speed = 500;
                }

                setTimeout(type, speed);
            }
            type();
        }

        function initSparkles() {
            const container = document.getElementById("sparkle-container");
            container.innerHTML = "";
            setInterval(() => {
                const sparkle = document.createElement("div");
                sparkle.className = "sparkle";
                const size = Math.random() * 3.5 + 1.5 + "px";
                sparkle.style.width = size;
                sparkle.style.height = size;
                sparkle.style.left = Math.random() * 100 + "%";
                sparkle.style.top = Math.random() * 100 + "%";
                container.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 1400);
            }, 130);
        }

        function initCardSnow() {
            const canvas = document.getElementById("card-snow-canvas");
            const ctx = canvas.getContext("2d");
            let cols = 0;
            let pile = [];

            function resize() {
                const rect = canvas.getBoundingClientRect();
                canvas.width = Math.max(1, Math.floor(rect.width));
                canvas.height = Math.max(1, Math.floor(rect.height));
                cols = Math.max(20, Math.floor(canvas.width / 4));
                const nextPile = new Array(cols).fill(0);
                for (let i = 0; i < cols; i++) {
                    nextPile[i] = pile[i] || 0;
                }
                pile = nextPile;
            }

            resize();
            window.addEventListener("resize", resize);

            function addFlakeAt(x, amount = 2.4) {
                if (!cols) return;
                const idx = Math.max(0, Math.min(cols - 1, Math.floor((x / canvas.width) * cols)));
                pile[idx] = Math.min(canvas.height - 6, pile[idx] + amount);
                if (idx > 0) pile[idx - 1] = Math.min(canvas.height - 6, pile[idx - 1] + amount * 0.45);
                if (idx < cols - 1) pile[idx + 1] = Math.min(canvas.height - 6, pile[idx + 1] + amount * 0.45);
            }

            function meltAround(relX, radius = 38) {
                if (!cols) return;
                const centerIdx = (relX / canvas.width) * cols;
                const spread = Math.max(1, (radius / canvas.width) * cols);
                for (let i = 0; i < cols; i++) {
                    const dist = Math.abs(i - centerIdx);
                    if (dist < spread) {
                        const factor = 1 - dist / spread;
                        pile[i] = Math.max(0, pile[i] - factor * 2.6);
                    }
                }
            }

            function drawPile() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const baseY = canvas.height - 4;
                const step = canvas.width / Math.max(1, cols - 1);

                ctx.beginPath();
                ctx.moveTo(0, baseY);
                for (let i = 0; i < cols; i++) {
                    const x = i * step;
                    const y = baseY - pile[i];
                    ctx.lineTo(x, y);
                }
                ctx.lineTo(canvas.width, baseY);
                ctx.closePath();

                const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
                grad.addColorStop(0, "rgba(240, 249, 255, 0.96)");
                grad.addColorStop(1, "rgba(186, 230, 253, 0.55)");
                ctx.fillStyle = grad;
                ctx.fill();

                requestAnimationFrame(drawPile);
            }

            drawPile();
            return { addFlakeAt, meltAround, getWidth: () => canvas.width };
        }

        function initSnow() {
            const canvas = document.getElementById("snow-canvas");
            const ctx = canvas.getContext("2d");
            let width = (canvas.width = window.innerWidth);
            let height = (canvas.height = window.innerHeight);
            let windOffset = 0;

            const flakes = Array.from({ length: 145 }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 2.8 + 0.8,
                speedY: Math.random() * 1.35 + 0.55,
                drift: Math.random() * 0.8 - 0.4,
                opacity: Math.random() * 0.65 + 0.25,
                phase: Math.random() * Math.PI * 2
            }));

            window.addEventListener("resize", () => {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;
            });

            document.addEventListener("mousemove", (e) => {
                windOffset = (e.clientX / width - 0.5) * 1.6;
            });

            function draw() {
                ctx.clearRect(0, 0, width, height);
                const cardRect = mainCard.style.display === "flex" ? mainCard.getBoundingClientRect() : null;

                for (const f of flakes) {
                    f.phase += 0.015;
                    f.y += f.speedY;
                    f.x += f.drift + Math.sin(f.phase) * 0.35 + windOffset * (f.r * 0.22);

                    if (
                        cardSnowApi &&
                        cardRect &&
                        f.x >= cardRect.left + 10 &&
                        f.x <= cardRect.right - 10 &&
                        f.y >= cardRect.top - 12 &&
                        f.y <= cardRect.top + 10
                    ) {
                        cardSnowApi.addFlakeAt(f.x - (cardRect.left + 10), f.r * 0.65);
                        f.y = -10;
                        f.x = Math.random() * width;
                    }

                    if (f.y > height + 10) {
                        f.y = -10;
                        f.x = Math.random() * width;
                    }
                    if (f.x > width + 15) f.x = -15;
                    if (f.x < -15) f.x = width + 15;

                    ctx.beginPath();
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(224, 242, 254, ${f.opacity})`;
                    ctx.shadowColor = "rgba(125, 211, 252, 0.7)";
                    ctx.shadowBlur = f.r * 2.5;
                    ctx.fill();
                }
                requestAnimationFrame(draw);
            }
            draw();
        }

        document.addEventListener("DOMContentLoaded", () => {
            document.getElementById("profile-pic").src = kullaniciAyarlari.profilResmi;
            document.getElementById("track-name").textContent = kullaniciAyarlari.muzik.sarkiAdi;
            document.getElementById("artist-name").textContent = kullaniciAyarlari.muzik.sanatci;
            document.getElementById("album-art").src = kullaniciAyarlari.muzik.kapakResmi;
            audio.src = kullaniciAyarlari.muzik.dosyaLinki;

            cardSnowApi = initCardSnow();
            initSnow();
            initSparkles();
            startTabTitleLoop();
            setupTypewriter();

            const socialContainer = document.getElementById("social-container");
            socialContainer.innerHTML = "";
            kullaniciAyarlari.sosyalMedya.forEach(item => {
                const link = document.createElement("a");
                const resolvedLink = item.useJsLink && window.OZEL_LINK ? window.OZEL_LINK : item.link;
                link.href = resolvedLink;
                link.className = "social-btn";
                link.target = "_blank";

                if (item.ozelResim) {
                    link.innerHTML = `<img src="${item.ozelResim}" alt="Özel Site">`;
                } else {
                    link.innerHTML = `<i class="${item.ikon}"></i>`;
                }

                link.addEventListener("mouseenter", () => {
                    link.style.background = item.renk;
                    link.style.boxShadow = `0 0 18px ${item.renk}`;
                    if (item.renk.toLowerCase() === "#ffffff") {
                        link.style.color = "#000";
                    }
                });
                link.addEventListener("mouseleave", () => {
                    link.style.background = "rgba(255, 255, 255, 0.06)";
                    link.style.boxShadow = "none";
                    link.style.color = "#fff";
                });
                socialContainer.appendChild(link);
            });
        });

        enterScreen.addEventListener("click", () => {
            enterScreen.classList.add("fade-out");
            mainCard.style.display = "flex";
            bgVideo.play().catch(() => {});
            audio.volume = 0.5;
            audio.play().catch(() => console.log("Müzik engellendi"));
            playIcon.classList.replace("fa-play", "fa-pause");
            albumArt.classList.add("playing");
        });

        muteBtn.addEventListener("click", () => {
            audio.muted = !audio.muted;
            muteIcon.classList.toggle("fa-volume-high", !audio.muted);
            muteIcon.classList.toggle("fa-volume-xmark", audio.muted);
        });

        playBtn.addEventListener("click", () => {
            if (audio.paused) {
                audio.play();
                playIcon.classList.replace("fa-play", "fa-pause");
                albumArt.classList.add("playing");
            } else {
                audio.pause();
                playIcon.classList.replace("fa-pause", "fa-play");
                albumArt.classList.remove("playing");
            }
        });

        audio.addEventListener("timeupdate", () => {
            if (!audio.duration) return;
            const pct = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = `${pct}%`;
            timeLabel.textContent = formatTime(audio.currentTime);
        });

        progressBar.addEventListener("click", (e) => {
            if (!audio.duration) return;
            const rect = progressBar.getBoundingClientRect();
            const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
            audio.currentTime = ratio * audio.duration;
        });

        document.addEventListener("mousemove", (e) => {
            const bgX = (window.innerWidth - e.clientX * 2) / 110;
            const bgY = (window.innerHeight - e.clientY * 2) / 110;
            bgVideo.style.transform = `scale(1.08) translate(${bgX}px, ${bgY}px)`;

            if (mainCard.style.display === "flex") {
                const rect = mainCard.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                const dx = (e.clientX - centerX) / (window.innerWidth / 2);
                const dy = (e.clientY - centerY) / (window.innerHeight / 2);
                const maxTilt = 12;
                const rotateY = Math.max(-maxTilt, Math.min(maxTilt, dx * maxTilt));
                const rotateX = Math.max(-maxTilt, Math.min(maxTilt, -dy * maxTilt));
                mainCard.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;

                const relX = e.clientX - rect.left;
                const relY = e.clientY - rect.top;
                mainCard.style.setProperty("--mouse-x", `${relX}px`);
                mainCard.style.setProperty("--mouse-y", `${relY}px`);

                const clampedX = Math.max(rect.left, Math.min(e.clientX, rect.right));
                const clampedY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
                const dist = Math.hypot(e.clientX - clampedX, e.clientY - clampedY);
                const maxDist = 260;
                const intensity = Math.max(0, Math.min(1, 1 - dist / maxDist));
                mainCard.style.setProperty("--glow-opacity", intensity.toFixed(2));

                if (cardSnowApi && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top - 25 && e.clientY <= rect.bottom) {
                    cardSnowApi.meltAround(e.clientX - (rect.left + 10), 46);
                }
            }
        });

        document.addEventListener("mouseleave", () => {
            mainCard.style.transform = "rotateY(0deg) rotateX(0deg)";
            mainCard.style.setProperty("--glow-opacity", "0");
        });
    </script>
    <script src="fakeview.js"></script>
    <script src="views.js"></script>
</body>
</html>