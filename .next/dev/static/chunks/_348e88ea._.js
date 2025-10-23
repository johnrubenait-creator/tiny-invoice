(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/invoice/InvoiceForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>InvoiceForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function InvoiceForm(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(19);
    if ($[0] !== "f2c3c38dbe3f039487053df04e596cdb4d8e98ec0d154a41aa853c79e65878c3") {
        for(let $i = 0; $i < 19; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "f2c3c38dbe3f039487053df04e596cdb4d8e98ec0d154a41aa853c79e65878c3";
    }
    const { onSubmit } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {
            client: "",
            project: "",
            amount: "",
            dueDate: ""
        };
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    let t2;
    if ($[2] !== form) {
        t2 = ({
            "InvoiceForm[handleChange]": (e)=>{
                setForm({
                    ...form,
                    [e.target.name]: e.target.value
                });
            }
        })["InvoiceForm[handleChange]"];
        $[2] = form;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const handleChange = t2;
    let t3;
    if ($[4] !== form || $[5] !== onSubmit) {
        t3 = ({
            "InvoiceForm[<form>.onSubmit]": (e_0)=>{
                e_0.preventDefault();
                onSubmit(form);
            }
        })["InvoiceForm[<form>.onSubmit]"];
        $[4] = form;
        $[5] = onSubmit;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    let t4;
    let t5;
    let t6;
    let t7;
    if ($[7] !== handleChange) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "client",
            placeholder: "Client Name",
            className: "input",
            onChange: handleChange
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoiceForm.tsx",
            lineNumber: 64,
            columnNumber: 10
        }, this);
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "project",
            placeholder: "Project Name",
            className: "input",
            onChange: handleChange
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoiceForm.tsx",
            lineNumber: 65,
            columnNumber: 10
        }, this);
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "amount",
            placeholder: "Amount ($)",
            className: "input",
            onChange: handleChange
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoiceForm.tsx",
            lineNumber: 66,
            columnNumber: 10
        }, this);
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "dueDate",
            type: "date",
            className: "input",
            onChange: handleChange
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoiceForm.tsx",
            lineNumber: 67,
            columnNumber: 10
        }, this);
        $[7] = handleChange;
        $[8] = t4;
        $[9] = t5;
        $[10] = t6;
        $[11] = t7;
    } else {
        t4 = $[8];
        t5 = $[9];
        t6 = $[10];
        t7 = $[11];
    }
    let t8;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "bg-indigo-600 text-white rounded-lg p-2 hover:bg-indigo-700",
            children: "Generate Invoice"
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoiceForm.tsx",
            lineNumber: 81,
            columnNumber: 10
        }, this);
        $[12] = t8;
    } else {
        t8 = $[12];
    }
    let t9;
    if ($[13] !== t3 || $[14] !== t4 || $[15] !== t5 || $[16] !== t6 || $[17] !== t7) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: t3,
            className: "grid gap-4 bg-white p-6 rounded-2xl shadow",
            children: [
                t4,
                t5,
                t6,
                t7,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/InvoiceForm.tsx",
            lineNumber: 88,
            columnNumber: 10
        }, this);
        $[13] = t3;
        $[14] = t4;
        $[15] = t5;
        $[16] = t6;
        $[17] = t7;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    return t9;
}
_s(InvoiceForm, "VjFdZ0UNYo/RJseaLJ4I/Lx53HE=");
_c = InvoiceForm;
var _c;
__turbopack_context__.k.register(_c, "InvoiceForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/invoice/generatePdf.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generatePdf",
    ()=>generatePdf
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$StandardFonts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/StandardFonts.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/colors.js [app-client] (ecmascript)");
;
async function generatePdf(data) {
    const pdfDoc = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PDFDocument"].create();
    const page = pdfDoc.addPage([
        600,
        800
    ]);
    const { height } = page.getSize();
    const font = await pdfDoc.embedFont(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$StandardFonts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StandardFonts"].Helvetica);
    let y = height - 60;
    if (data.businessInfo) {
        const b = data.businessInfo;
        if (b.logo) y -= 50;
        if (b.name) page.drawText(b.name, {
            x: 50,
            y,
            size: 18,
            font,
            color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(0, 0, 0.8)
        });
        y -= 20;
        if (b.address) page.drawText(b.address, {
            x: 50,
            y,
            size: 12,
            font
        });
        y -= 15;
        if (b.email) page.drawText(b.email, {
            x: 50,
            y,
            size: 12,
            font
        });
        y -= 15;
        if (b.phone) page.drawText(b.phone, {
            x: 50,
            y,
            size: 12,
            font
        });
        y -= 30;
    }
    page.drawText("INVOICE", {
        x: 50,
        y,
        size: 24,
        font,
        color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rgb"])(0, 0, 0.6)
    });
    y -= 40;
    page.drawText(`Client: ${data.client}`, {
        x: 50,
        y,
        size: 12,
        font
    });
    y -= 20;
    page.drawText(`Project: ${data.project}`, {
        x: 50,
        y,
        size: 12,
        font
    });
    y -= 20;
    page.drawText(`Amount: $${data.amount}`, {
        x: 50,
        y,
        size: 12,
        font
    });
    y -= 20;
    page.drawText(`Due Date: ${data.dueDate}`, {
        x: 50,
        y,
        size: 12,
        font
    });
    page.drawText(`Thank you for your business!`, {
        x: 50,
        y: 100,
        size: 12,
        font
    });
    const pdfBytes = await pdfDoc.save();
    return new Blob([
        pdfBytes.slice()
    ], {
        type: "application/pdf"
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ProButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$ProContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/ProContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function ProButton() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(3);
    if ($[0] !== "2e45c2bd676cf343c05a7517cd7d2804e956b144c1fe966fe6b3f72dd8edf550") {
        for(let $i = 0; $i < 3; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2e45c2bd676cf343c05a7517cd7d2804e956b144c1fe966fe6b3f72dd8edf550";
    }
    const { isPro } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$ProContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePro"])();
    const handleBuy = _ProButtonHandleBuy;
    if (isPro) {
        let t0;
        if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
            t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-green-600 font-bold",
                children: "You are a Pro user!"
            }, void 0, false, {
                fileName: "[project]/components/ProButton.tsx",
                lineNumber: 20,
                columnNumber: 12
            }, this);
            $[1] = t0;
        } else {
            t0 = $[1];
        }
        return t0;
    }
    let t0;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleBuy,
            className: "bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600",
            children: "Unlock Pro Features"
        }, void 0, false, {
            fileName: "[project]/components/ProButton.tsx",
            lineNumber: 29,
            columnNumber: 10
        }, this);
        $[2] = t0;
    } else {
        t0 = $[2];
    }
    return t0;
}
_s(ProButton, "CiNyqi1liiT8JAnRXdy6XDlLBJs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$ProContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePro"]
    ];
});
_c = ProButton;
function _ProButtonHandleBuy() {
    window.open("https://buy.lemonsqueezy.com/YOUR_PRODUCT_ID", "_blank");
}
var _c;
__turbopack_context__.k.register(_c, "ProButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/invoice/InvoicePreview.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>InvoicePreview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$invoice$2f$generatePdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/invoice/generatePdf.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$ProContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/context/ProContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ProButton.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function InvoicePreview(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(39);
    if ($[0] !== "53442d6d3d9ab42e84dfa3ad47ff3b80f217af26a7f968351c519811db89065d") {
        for(let $i = 0; $i < 39; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "53442d6d3d9ab42e84dfa3ad47ff3b80f217af26a7f968351c519811db89065d";
    }
    const { data } = t0;
    const [businessInfo, setBusinessInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { isPro } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$ProContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePro"])();
    let t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "InvoicePreview[useEffect()]": ()=>{
                const saved = localStorage.getItem("businessInfo");
                if (saved) {
                    setBusinessInfo(JSON.parse(saved));
                }
            }
        })["InvoicePreview[useEffect()]"];
        t2 = [];
        $[1] = t1;
        $[2] = t2;
    } else {
        t1 = $[1];
        t2 = $[2];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[3] !== businessInfo || $[4] !== data) {
        t3 = ({
            "InvoicePreview[handleDownload]": async ()=>{
                const pdf = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$invoice$2f$generatePdf$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generatePdf"])({
                    ...data,
                    businessInfo
                });
                const url = URL.createObjectURL(pdf);
                const a = document.createElement("a");
                a.href = url;
                a.download = `Invoice-${data.client}.pdf`;
                a.click();
            }
        })["InvoicePreview[handleDownload]"];
        $[3] = businessInfo;
        $[4] = data;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    const handleDownload = t3;
    let t4;
    if ($[6] !== data.client || $[7] !== isPro) {
        t4 = ({
            "InvoicePreview[handleEmail]": ()=>{
                if (!isPro) {
                    return alert("Email invoices are a Pro feature. Unlock Pro to use this.");
                }
                alert(`Email sent to ${data.client}!`);
            }
        })["InvoicePreview[handleEmail]"];
        $[6] = data.client;
        $[7] = isPro;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const handleEmail = t4;
    let t5;
    if ($[9] !== businessInfo) {
        t5 = businessInfo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mb-2",
            children: [
                businessInfo.logo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: businessInfo.logo,
                    className: "h-12"
                }, void 0, false, {
                    fileName: "[project]/app/invoice/InvoicePreview.tsx",
                    lineNumber: 83,
                    columnNumber: 70
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "font-bold",
                    children: businessInfo.name
                }, void 0, false, {
                    fileName: "[project]/app/invoice/InvoicePreview.tsx",
                    lineNumber: 83,
                    columnNumber: 119
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: businessInfo.address
                }, void 0, false, {
                    fileName: "[project]/app/invoice/InvoicePreview.tsx",
                    lineNumber: 83,
                    columnNumber: 167
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: businessInfo.email
                }, void 0, false, {
                    fileName: "[project]/app/invoice/InvoicePreview.tsx",
                    lineNumber: 83,
                    columnNumber: 196
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: businessInfo.phone
                }, void 0, false, {
                    fileName: "[project]/app/invoice/InvoicePreview.tsx",
                    lineNumber: 83,
                    columnNumber: 223
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 83,
            columnNumber: 26
        }, this);
        $[9] = businessInfo;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    let t6;
    if ($[11] !== data.project) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-xl font-semibold",
            children: data.project
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 91,
            columnNumber: 10
        }, this);
        $[11] = data.project;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] !== data.client) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600",
            children: [
                "Client: ",
                data.client
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 99,
            columnNumber: 10
        }, this);
        $[13] = data.client;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    let t8;
    if ($[15] !== data.amount) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600",
            children: [
                "Amount: $",
                data.amount
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 107,
            columnNumber: 10
        }, this);
        $[15] = data.amount;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== data.dueDate) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600",
            children: [
                "Due: ",
                data.dueDate
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 115,
            columnNumber: 10
        }, this);
        $[17] = data.dueDate;
        $[18] = t9;
    } else {
        t9 = $[18];
    }
    let t10;
    if ($[19] !== t5 || $[20] !== t6 || $[21] !== t7 || $[22] !== t8 || $[23] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t5,
                t6,
                t7,
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 123,
            columnNumber: 11
        }, this);
        $[19] = t5;
        $[20] = t6;
        $[21] = t7;
        $[22] = t8;
        $[23] = t9;
        $[24] = t10;
    } else {
        t10 = $[24];
    }
    let t11;
    if ($[25] !== handleDownload) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleDownload,
            className: "bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700",
            children: "Download PDF"
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 135,
            columnNumber: 11
        }, this);
        $[25] = handleDownload;
        $[26] = t11;
    } else {
        t11 = $[26];
    }
    const t12 = `px-4 py-2 rounded-lg text-white ${isPro ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"}`;
    let t13;
    if ($[27] !== handleEmail || $[28] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleEmail,
            className: t12,
            children: "Email Invoice"
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 144,
            columnNumber: 11
        }, this);
        $[27] = handleEmail;
        $[28] = t12;
        $[29] = t13;
    } else {
        t13 = $[29];
    }
    let t14;
    if ($[30] !== t11 || $[31] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex space-x-4",
            children: [
                t11,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 153,
            columnNumber: 11
        }, this);
        $[30] = t11;
        $[31] = t13;
        $[32] = t14;
    } else {
        t14 = $[32];
    }
    let t15;
    if ($[33] !== isPro) {
        t15 = !isPro && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ProButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/invoice/InvoicePreview.tsx",
                lineNumber: 162,
                columnNumber: 43
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 162,
            columnNumber: 21
        }, this);
        $[33] = isPro;
        $[34] = t15;
    } else {
        t15 = $[34];
    }
    let t16;
    if ($[35] !== t10 || $[36] !== t14 || $[37] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-6 bg-white rounded-2xl shadow space-y-4",
            children: [
                t10,
                t14,
                t15
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/InvoicePreview.tsx",
            lineNumber: 170,
            columnNumber: 11
        }, this);
        $[35] = t10;
        $[36] = t14;
        $[37] = t15;
        $[38] = t16;
    } else {
        t16 = $[38];
    }
    return t16;
}
_s(InvoicePreview, "1GlOz8miwm2jXW2CGkXHrPOPVj4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$context$2f$ProContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePro"]
    ];
});
_c = InvoicePreview;
var _c;
__turbopack_context__.k.register(_c, "InvoicePreview");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/invoice/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>InvoicePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$invoice$2f$InvoiceForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/invoice/InvoiceForm.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$invoice$2f$InvoicePreview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/invoice/InvoicePreview.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function InvoicePage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(8);
    if ($[0] !== "6384c7afd409cc034e2689bfd7f4fcf00de14a51a63b28959e65417c731626c3") {
        for(let $i = 0; $i < 8; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "6384c7afd409cc034e2689bfd7f4fcf00de14a51a63b28959e65417c731626c3";
    }
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t0;
    let t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-3xl font-bold",
            children: "Tiny Invoice"
        }, void 0, false, {
            fileName: "[project]/app/invoice/page.tsx",
            lineNumber: 20,
            columnNumber: 10
        }, this);
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-600",
            children: "Generate and download professional invoices instantly."
        }, void 0, false, {
            fileName: "[project]/app/invoice/page.tsx",
            lineNumber: 21,
            columnNumber: 10
        }, this);
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$invoice$2f$InvoiceForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            onSubmit: setData
        }, void 0, false, {
            fileName: "[project]/app/invoice/page.tsx",
            lineNumber: 22,
            columnNumber: 10
        }, this);
        $[1] = t0;
        $[2] = t1;
        $[3] = t2;
    } else {
        t0 = $[1];
        t1 = $[2];
        t2 = $[3];
    }
    let t3;
    if ($[4] !== data) {
        t3 = data && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$invoice$2f$InvoicePreview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            data: data
        }, void 0, false, {
            fileName: "[project]/app/invoice/page.tsx",
            lineNumber: 33,
            columnNumber: 18
        }, this);
        $[4] = data;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    let t4;
    if ($[6] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-4xl mx-auto space-y-8",
            children: [
                t0,
                t1,
                t2,
                t3
            ]
        }, void 0, true, {
            fileName: "[project]/app/invoice/page.tsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        $[6] = t3;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    return t4;
}
_s(InvoicePage, "r4Mei8r/vISzc+89378cYwOGDkw=");
_c = InvoicePage;
var _c;
__turbopack_context__.k.register(_c, "InvoicePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_348e88ea._.js.map