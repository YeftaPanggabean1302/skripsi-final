import React from "react";

const CardChartProgress = ({ progress = 55, size = 280, style = {} }) => {
    const radius = 110; // increased from 60
    const stroke = 28; // increased for proportion
    const normalizedRadius = radius - stroke / 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const halfCircumference = circumference / 2;

    // Animated progress state
    const [animatedProgress, setAnimatedProgress] = React.useState(0);

    React.useEffect(() => {
        let frame: number;
        let start = animatedProgress;
        let end = progress;
        let duration = 900; // ms
        let startTime: number | null = null;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const percent = Math.min(elapsed / duration, 1);
            const value = start + (end - start) * percent;
            setAnimatedProgress(value);
            if (percent < 1) {
                frame = requestAnimationFrame(animate);
            }
        };
        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, [progress]);

    const strokeDashoffset =
        halfCircumference - (animatedProgress / 100) * halfCircumference;

    return (
        <div
            style={{
                position: "relative",
                width: "100%",
                maxWidth: "480px", // increased max width
                height: "320px", // increased height
                borderRadius: "18px", // slightly larger radius
                boxShadow:
                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 8px 24px",
                background: "#fff",
                padding: "18px", // more padding
                ...style,
            }}
        >
            <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${radius * 2} ${radius * 2}`}
                style={{
                    aspectRatio: "1.8 / 1.4",
                    transform: "rotate(-180deg)",
                    overflow: "visible",
                    display: "block",
                    marginBottom: "-5em",
                }}
            >
                <defs>
                    <linearGradient id="grad" x1="1" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#83DCFF" />
                        <stop offset="100%" stopColor="#0E128B" />
                    </linearGradient>
                    <linearGradient id="gradLight" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#dde4fa" />
                        <stop offset="100%" stopColor="#f4f7ff" />
                    </linearGradient>
                    <filter
                        id="circleShadow"
                        x="-20%"
                        y="-20%"
                        width="140%"
                        height="140%"
                    >
                        <feDropShadow
                            dx="0"
                            dy="0"
                            stdDeviation="4"
                            floodColor="#000"
                            floodOpacity="0.18"
                        />
                    </filter>
                </defs>
                {/* Background half circle */}
                <circle
                    stroke="url(#gradLight)"
                    fill="transparent"
                    strokeWidth={stroke}
                    strokeLinecap="butt"
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                    strokeDasharray={`${halfCircumference} ${circumference}`}
                    strokeDashoffset={0}
                    filter="url(#circleShadow)"
                />
                {/* Foreground progress */}
                <circle
                    stroke="url(#grad)"
                    fill="transparent"
                    strokeWidth={stroke}
                    strokeLinecap="butt"
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                    strokeDasharray={`${halfCircumference} ${circumference}`}
                    strokeDashoffset={strokeDashoffset}
                    filter="url(#circleShadow)"
                />
            </svg>
            <div
                style={{
                    position: "absolute",
                    top: "60%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    width: "auto",
                    minWidth: "70px", // increased min width
                    textAlign: "center",
                    pointerEvents: "none",
                }}
            >
                <span
                    style={{
                        fontWeight: "bold",
                        fontSize: 50, // increased font size
                        color: "#222",
                        marginBottom: 7,
                    }}
                >
                    {Math.round(animatedProgress)}%
                </span>
                <span
                    className="fs-12 text-muted-tjsl"
                    style={{
                        fontSize: "15px", // increased font size
                        color: "#b1b1b1",
                        textAlign: "center",
                        fontWeight: "normal",
                        margin: 0,
                        whiteSpace: "nowrap",
                    }}
                >
                    Progress Dokumentasi Penyaluran
                </span>
            </div>
        </div>
    );
};

export default CardChartProgress;
