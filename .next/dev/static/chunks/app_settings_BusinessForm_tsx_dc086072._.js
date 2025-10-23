(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/settings/BusinessForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BusinessForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function BusinessForm() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(37);
    if ($[0] !== "70e593fb0b15f7048cc5645d919d1688295f267d6722953ac31f1bd8eebf1965") {
        for(let $i = 0; $i < 37; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "70e593fb0b15f7048cc5645d919d1688295f267d6722953ac31f1bd8eebf1965";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = {
            name: "",
            address: "",
            email: "",
            phone: "",
            logo: ""
        };
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [info, setInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    let t1;
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "BusinessForm[useEffect()]": ()=>{
                const saved = localStorage.getItem("businessInfo");
                if (saved) {
                    setInfo(JSON.parse(saved));
                }
            }
        })["BusinessForm[useEffect()]"];
        t2 = [];
        $[2] = t1;
        $[3] = t2;
    } else {
        t1 = $[2];
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[4] !== info) {
        t3 = ({
            "BusinessForm[handleChange]": (e)=>{
                setInfo({
                    ...info,
                    [e.target.name]: e.target.value
                });
            }
        })["BusinessForm[handleChange]"];
        $[4] = info;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    const handleChange = t3;
    let t4;
    if ($[6] !== info) {
        t4 = ({
            "BusinessForm[handleLogoUpload]": (e_0)=>{
                const file = e_0.target.files?.[0];
                if (!file) {
                    return;
                }
                const reader = new FileReader();
                reader.onloadend = ()=>setInfo({
                        ...info,
                        logo: reader.result
                    });
                reader.readAsDataURL(file);
            }
        })["BusinessForm[handleLogoUpload]"];
        $[6] = info;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    const handleLogoUpload = t4;
    let t5;
    if ($[8] !== info) {
        t5 = ({
            "BusinessForm[handleSave]": ()=>{
                localStorage.setItem("businessInfo", JSON.stringify(info));
                alert("Business info saved!");
            }
        })["BusinessForm[handleSave]"];
        $[8] = info;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    const handleSave = t5;
    let t6;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-2xl font-bold",
            children: "My Business Info"
        }, void 0, false, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 107,
            columnNumber: 10
        }, this);
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    let t7;
    if ($[11] !== handleChange || $[12] !== info.name) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "name",
            placeholder: "Business Name",
            className: "input",
            value: info.name,
            onChange: handleChange
        }, void 0, false, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 114,
            columnNumber: 10
        }, this);
        $[11] = handleChange;
        $[12] = info.name;
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    let t8;
    if ($[14] !== handleChange || $[15] !== info.address) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "address",
            placeholder: "Address",
            className: "input",
            value: info.address,
            onChange: handleChange
        }, void 0, false, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 123,
            columnNumber: 10
        }, this);
        $[14] = handleChange;
        $[15] = info.address;
        $[16] = t8;
    } else {
        t8 = $[16];
    }
    let t9;
    if ($[17] !== handleChange || $[18] !== info.email) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "email",
            placeholder: "Email",
            className: "input",
            value: info.email,
            onChange: handleChange
        }, void 0, false, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 132,
            columnNumber: 10
        }, this);
        $[17] = handleChange;
        $[18] = info.email;
        $[19] = t9;
    } else {
        t9 = $[19];
    }
    let t10;
    if ($[20] !== handleChange || $[21] !== info.phone) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            name: "phone",
            placeholder: "Phone",
            className: "input",
            value: info.phone,
            onChange: handleChange
        }, void 0, false, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 141,
            columnNumber: 11
        }, this);
        $[20] = handleChange;
        $[21] = info.phone;
        $[22] = t10;
    } else {
        t10 = $[22];
    }
    let t11;
    if ($[23] !== handleLogoUpload) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "file",
            accept: "image/*",
            onChange: handleLogoUpload
        }, void 0, false, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 150,
            columnNumber: 11
        }, this);
        $[23] = handleLogoUpload;
        $[24] = t11;
    } else {
        t11 = $[24];
    }
    let t12;
    if ($[25] !== info.logo) {
        t12 = info.logo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: info.logo,
            alt: "Logo Preview",
            className: "h-16 mt-2"
        }, void 0, false, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 158,
            columnNumber: 24
        }, this);
        $[25] = info.logo;
        $[26] = t12;
    } else {
        t12 = $[26];
    }
    let t13;
    if ($[27] !== handleSave) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleSave,
            className: "bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700",
            children: "Save"
        }, void 0, false, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 166,
            columnNumber: 11
        }, this);
        $[27] = handleSave;
        $[28] = t13;
    } else {
        t13 = $[28];
    }
    let t14;
    if ($[29] !== t10 || $[30] !== t11 || $[31] !== t12 || $[32] !== t13 || $[33] !== t7 || $[34] !== t8 || $[35] !== t9) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-lg mx-auto bg-white p-6 rounded-2xl shadow space-y-4",
            children: [
                t6,
                t7,
                t8,
                t9,
                t10,
                t11,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/app/settings/BusinessForm.tsx",
            lineNumber: 174,
            columnNumber: 11
        }, this);
        $[29] = t10;
        $[30] = t11;
        $[31] = t12;
        $[32] = t13;
        $[33] = t7;
        $[34] = t8;
        $[35] = t9;
        $[36] = t14;
    } else {
        t14 = $[36];
    }
    return t14;
}
_s(BusinessForm, "7fU9RNIrqOxrbgFAToUgSZqGi0s=");
_c = BusinessForm;
var _c;
__turbopack_context__.k.register(_c, "BusinessForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_settings_BusinessForm_tsx_dc086072._.js.map