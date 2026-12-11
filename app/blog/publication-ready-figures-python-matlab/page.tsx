import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  List,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* SEO: metadata, FAQs and structured data                             */
/* ------------------------------------------------------------------ */

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://scholargrid.org"
).replace(/\/$/, "");

const SLUG =
  "/blog/publication-ready-figures-python-matlab-dpi-colorblind-typography";
const PAGE_URL = `${SITE_URL}${SLUG}`;

const TITLE =
  "Publication-Ready Figures in Python and MATLAB: DPI, Colorblind Palettes, and Typography Rules for Top Journals";
const DESCRIPTION =
  "A technical guide to raster and vector formats, DPI and pixel dimensions, colorblind-safe palettes, figure typography, complete Python and MATLAB scripts, CFD figure design, and a pre-submission checklist.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "publication-ready figures Python",
    "publication quality figures MATLAB",
    "figure DPI for journals",
    "colorblind friendly color palette",
    "Okabe-Ito palette",
    "Matplotlib savefig dpi",
    "MATLAB exportgraphics",
    "scientific figure typography",
    "CFD figure design",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    siteName: "ScholarGrid",
    title: `${TITLE} | ScholarGrid`,
    description: DESCRIPTION,
    publishedTime: "2026-12-11T00:00:00Z",
    modifiedTime: "2026-12-11T00:00:00Z",
    authors: ["ScholarGrid Research Team"],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

type Faq = { q: string; a: string };

const faqs: Faq[] = [
  {
    q: "What DPI do journals require for figures?",
    a: "Publisher guidance commonly asks for about 300 dpi for halftone (photographic) images, higher for combination figures, and several hundred up to 1200 dpi for bitmapped line art. These numbers are indicative and differ between journals. A vector line plot has no resolution at all, and the journal's artwork instructions always take precedence. To check a raster file, multiply the dpi by the printed width in inches: a 3.5 in figure at 300 dpi needs 1050 pixels across.",
  },
  {
    q: "Does changing the dpi tag in the file make a figure sharper?",
    a: "No. The dpi tag only states the intended printed size, and the pixel dimensions determine what detail exists. An image of 1050 by 780 pixels tagged as 72 dpi claims a size of about 14.6 by 10.8 in, and re-tagging it as 300 dpi changes the claim to 3.5 by 2.6 in without changing a single pixel. Upsampling also adds no detail. It only smooths edges.",
  },
  {
    q: "Should contour plots be saved as vector or raster files?",
    a: "It depends on the figure. A vector file stores every filled patch as a polygon, which can leave hairline seams in some viewers and produce very large files on fine grids. A good compromise is to keep axes and text as vector objects while rasterising only the filled field at 300 to 600 dpi, or to export a high-resolution TIFF or PNG when the journal asks for raster artwork.",
  },
  {
    q: "Which colors are safe for colorblind readers?",
    a: "Use the Okabe-Ito set for unordered categories, a perceptually uniform sequential map such as viridis for magnitude fields, and a diverging map centred on zero for signed quantities. Avoid red-green pairs and rainbow maps such as jet. Back colour up with line styles, markers, or direct labels so the figure still works in a greyscale print.",
  },
  {
    q: "What font sizes should I use in a figure?",
    a: "Judge sizes at the final printed width. As working defaults, this guide uses 8 pt for axis labels, 7 pt for tick labels and legends, 6 to 7 pt for annotations, and 8 to 9 pt bold for panel labels. Build the figure at its final width, for example 3.5 in for one column, so the sizes in the script are the sizes on paper. The journal's minimum sizes take precedence.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${PAGE_URL}#article`,
      headline: TITLE,
      description: DESCRIPTION,
      datePublished: "2026-12-11",
      dateModified: "2026-12-11",
      inLanguage: "en",
      mainEntityOfPage: PAGE_URL,
      author: {
        "@type": "Organization",
        name: "ScholarGrid Research Team",
        url: `${SITE_URL}/about-us`,
      },
      publisher: {
        "@type": "Organization",
        name: "ScholarGrid",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Knowledge Library",
          item: `${SITE_URL}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Publication-Ready Figures in Python and MATLAB",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Table of contents and related guides                                */
/* ------------------------------------------------------------------ */

const contents = [
  { id: "introduction", title: "Introduction" },
  { id: "raster-vector", title: "Raster and vector graphics" },
  { id: "dpi-resolution", title: "DPI, resolution, and dimensions" },
  { id: "colorblind", title: "Colorblind-friendly visualization" },
  { id: "typography", title: "Professional typography" },
  { id: "python", title: "Figures in Python" },
  { id: "matlab", title: "Figures in MATLAB" },
  { id: "python-vs-matlab", title: "Python versus MATLAB export" },
  { id: "cfd", title: "Figures for CFD and mathematics" },
  { id: "mistakes", title: "Common mistakes" },
  { id: "checklist", title: "Quality-control checklist" },
  { id: "conclusion", title: "Conclusion" },
  { id: "supplementary", title: "Supplementary files" },
  { id: "faq", title: "FAQs" },
  { id: "references", title: "References" },
];

const related = [
  {
    href: "/blog/contour-visualizations",
    title: "Contour Plots & 3D Visualizations in Python and MATLAB",
    text: "Build publication-quality contour plots, color maps, and 3D scientific figures.",
  },
  {
    href: "/blog/python-vs-matlab-scientific-computing",
    title: "Python vs MATLAB for Scientific Computing",
    text: "Compare solvers, visualization, machine learning, and cost to choose a research tool.",
  },
  {
    href: "/blog/formatting-guide",
    title: "Formatting Engineering Manuscripts for Elsevier & IEEE",
    text: "Templates, section structure, equations, reference styles, and figure requirements.",
  },
  {
    href: "/blog/paper-rejection-reasons",
    title: "Common Reasons Engineering Manuscripts Get Rejected",
    text: "The usual causes of rejection and presentation problems, with fixes.",
  },
];

/* ------------------------------------------------------------------ */
/* Code listings                                                       */
/* ------------------------------------------------------------------ */

const LISTINGS: Record<number, string> = {
  1: String.raw`"""sg_style.py - shared Matplotlib settings for the ScholarGrid figure examples."""
import matplotlib as mpl
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm

# Okabe-Ito palette (Okabe & Ito, 2008), a qualitative set designed for colour-vision deficiency.
OKABE_ITO = {
    "black": "#000000", "orange": "#E69F00", "sky": "#56B4E9", "green": "#009E73",
    "yellow": "#F0E442", "blue": "#0072B2", "vermilion": "#D55E00", "purple": "#CC79A7",
}
# Four lines that stay distinguishable on white paper (yellow is omitted: low contrast).
LINE_COLORS = [OKABE_ITO["blue"], OKABE_ITO["vermilion"], OKABE_ITO["green"], OKABE_ITO["purple"]]
LINE_STYLES = ["-", "--", "-.", ":"]
MARKERS = ["o", "s", "^", "D"]

def pick_font(candidates=("Arial", "Helvetica", "Liberation Sans", "DejaVu Sans")):
    """Return the first installed font from the list, so the script runs on any machine."""
    installed = {f.name for f in fm.fontManager.ttflist}
    return next((c for c in candidates if c in installed), "DejaVu Sans")

def apply_style(base_size=8):
    """Apply journal-oriented defaults. Sizes are in points at FINAL printed size."""
    font = pick_font()
    mpl.rcParams.update({
        "figure.dpi": 150,                 # on-screen preview only
        "savefig.dpi": 300,                # raster export resolution
        "font.family": "sans-serif",
        "font.sans-serif": [font],
        "mathtext.fontset": "custom",      # make math use the same family as the text
        "mathtext.rm": font,
        "mathtext.it": f"{font}:italic",
        "mathtext.bf": f"{font}:bold",
        "mathtext.cal": font,              # avoids a missing-"cursive" font warning
        "mathtext.sf": font,
        "mathtext.tt": font,
        "font.size": base_size,
        "axes.labelsize": base_size,
        "axes.titlesize": base_size,
        "xtick.labelsize": base_size - 1,
        "ytick.labelsize": base_size - 1,
        "legend.fontsize": base_size - 1,
        "axes.linewidth": 0.8,
        "lines.linewidth": 1.4,
        "lines.markersize": 4,
        "xtick.direction": "in",
        "ytick.direction": "in",
        "xtick.major.width": 0.8,
        "ytick.major.width": 0.8,
        "pdf.fonttype": 42,                # embed TrueType fonts in PDF (editable text)
        "ps.fonttype": 42,
        "svg.fonttype": "path",            # convert glyphs to outlines: font-independent SVG
    })
    return font

def save_all(fig, stem, formats=("png", "pdf", "svg"), dpi=300):
    """Export the same figure object to several formats without cropping it."""
    for ext in formats:
        fig.savefig(f"{stem}.{ext}", dpi=dpi)   # dpi only affects raster formats`,
  2: String.raw`import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(3.5, 2.6))
ax.plot([0, 1], [0, 1])
fig.savefig("figure.tiff", dpi=300, pil_kwargs={"compression": "tiff_lzw"})`,
  3: String.raw`"""Figure 5: multi-series line plot with colour, line style and marker encoding."""
import numpy as np
import matplotlib.pyplot as plt
from sg_style import apply_style, save_all, LINE_COLORS, LINE_STYLES, MARKERS

apply_style()

# Illustrative data (NOT experimental): similarity solution for flow over a stretching
# sheet with a magnetic parameter M, f'(eta) = exp(-sqrt(1 + M) * eta) (Crane, 1970, with M).
eta = np.linspace(0.0, 6.0, 400)
M_values = [0.0, 1.0, 3.0, 8.0]

fig, ax = plt.subplots(figsize=(3.5, 2.6), constrained_layout=True)  # single-column size, inches
for k, (M, c, ls, mk) in enumerate(zip(M_values, LINE_COLORS, LINE_STYLES, MARKERS)):
    fprime = np.exp(-np.sqrt(1.0 + M) * eta)
    ax.plot(eta, fprime, color=c, ls=ls, marker=mk, markerfacecolor="white",
            markevery=(20 * k, 80),        # (offset, step) so markers do not coincide
            label=rf"$M={M:g}$")

ax.set_xlabel(r"$\eta$")
ax.set_ylabel(r"$f'(\eta)$")
ax.set_xlim(0, 6)
ax.set_ylim(0, 1.02)
ax.legend(frameon=False, loc="upper right", title="Magnetic parameter", title_fontsize=7)

save_all(fig, "fig05_line_plot")`,
  4: String.raw`"""Figure 6: filled contour map with labelled isolines and a readable colour bar."""
import numpy as np
from scipy.special import erfc
import matplotlib.pyplot as plt
from sg_style import apply_style, save_all

apply_style()

# Illustrative field (NOT a simulation result): a thermal boundary layer whose thickness
# grows like sqrt(x), theta = erfc(y / (2 delta(x))), with delta(x) = 0.25 sqrt(x).
x = np.linspace(0.02, 1.0, 300)
y = np.linspace(0.0, 0.5, 300)
X, Y = np.meshgrid(x, y)
delta = 0.25 * np.sqrt(X)
theta = erfc(Y / (2.0 * delta))

fig, ax = plt.subplots(figsize=(3.5, 2.7), constrained_layout=True)
levels = np.linspace(0.0, 1.0, 11)
cf = ax.contourf(X, Y, theta, levels=levels, cmap="viridis")      # perceptually uniform
cs = ax.contour(X, Y, theta, levels=levels[1:-1:2], colors="white", linewidths=0.5)
ax.clabel(cs, fmt="%.1f", fontsize=6)                              # isoline values

cb = fig.colorbar(cf, ax=ax, pad=0.02, fraction=0.06)
cb.set_label(r"$\theta$ (dimensionless temperature)")
cb.set_ticks([0, 0.2, 0.4, 0.6, 0.8, 1.0])
cb.outline.set_linewidth(0.6)

ax.set_xlabel(r"$x/L$")
ax.set_ylabel(r"$y/L$")
save_all(fig, "fig06_contour")`,
  5: String.raw`"""Figure 7: 2 x 2 multi-panel figure with consistent encoding across panels."""
import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import solve_bvp, cumulative_trapezoid
from sg_style import apply_style, save_all, LINE_COLORS, LINE_STYLES, MARKERS

apply_style()
M_values = [0.0, 1.0, 3.0, 8.0]                  # colour ALWAYS encodes M in panels a, c, d

def f_exact(eta, M):
    """Analytical f(eta) of the stretching-sheet problem f''' + f f'' - f'^2 - M f' = 0."""
    b = np.sqrt(1.0 + M)
    return (1.0 - np.exp(-b * eta)) / b

def f_numeric(M, L=20.0, n=201):
    """Numerical solution with solve_bvp (boundary conditions imposed at eta = 0 and L)."""
    def rhs(eta, y):                              # y = [f, f', f'']
        return np.vstack([y[1], y[2], y[1] ** 2 + M * y[1] - y[0] * y[2]])
    def bc(ya, yb):
        return np.array([ya[0], ya[1] - 1.0, yb[1]])
    eta = np.linspace(0, L, n)
    guess = np.vstack([1 - np.exp(-eta), np.exp(-eta), -np.exp(-eta)])
    return solve_bvp(rhs, bc, eta, guess, tol=1e-9, max_nodes=100000)

def theta_profile(eta, M, Pr):
    """Isothermal-wall solution of theta'' + Pr f theta' = 0 by quadrature."""
    F = cumulative_trapezoid(f_exact(eta, M), eta, initial=0.0)
    w = np.exp(-Pr * F)
    cum = cumulative_trapezoid(w, eta, initial=0.0)
    return 1.0 - cum / cum[-1], 1.0 / cum[-1]      # theta(eta), reduced Nusselt number

eta = np.linspace(0, 40, 8001)
fig, axs = plt.subplots(2, 2, figsize=(7.0, 5.2), constrained_layout=True)
(axa, axb), (axc, axd) = axs

# (a) velocity: lines = analytical, markers = numerical (every 6th collocation node)
for M, c, ls, mk in zip(M_values, LINE_COLORS, LINE_STYLES, MARKERS):
    sol = f_numeric(M)
    axa.plot(eta, np.exp(-np.sqrt(1 + M) * eta), color=c, ls=ls, label=rf"$M={M:g}$")
    e = np.linspace(0.0, 6.0, 25)                 # sample the numerical solution at 25 points
    axa.plot(e, sol.sol(e)[1], ls="none", marker=mk, color=c, markerfacecolor="white", ms=3.5)
axa.set(xlim=(0, 6), ylim=(0, 1.02), xlabel=r"$\eta$", ylabel=r"$f'(\eta)$")
axa.legend(frameon=False, title="Lines: analytical\nMarkers: numerical", title_fontsize=6.5)

# (b) temperature at fixed M = 1: Prandtl number encoded by line style in neutral black
for Pr, ls in zip([0.7, 1.0, 3.0, 7.0], LINE_STYLES):
    th, _ = theta_profile(eta, 1.0, Pr)
    axb.plot(eta, th, color="black", ls=ls, label=rf"$Pr={Pr:g}$")
axb.set(xlim=(0, 8), ylim=(0, 1.02), xlabel=r"$\eta$", ylabel=r"$\theta(\eta)$")
axb.legend(frameon=False, title=r"$M=1$", title_fontsize=7)

# (c) absolute error of the numerical solution against the analytical one (log scale)
for M, c, ls in zip(M_values, LINE_COLORS, LINE_STYLES):
    sol = f_numeric(M)
    e = np.linspace(0, 12, 400)
    err = np.abs(sol.sol(e)[1] - np.exp(-np.sqrt(1 + M) * e))
    axc.semilogy(e, np.maximum(err, 1e-16), color=c, ls=ls, label=rf"$M={M:g}$")
axc.set(xlim=(0, 12), ylim=(1e-16, 1e-3), xlabel=r"$\eta$", ylabel=r"$|f'_{num}-f'_{exact}|$")
axc.legend(frameon=False, ncol=2, loc="upper left")

# (d) reduced Nusselt number against Prandtl number
Pr_grid = np.linspace(0.5, 10, 40)
for M, c, ls, mk in zip(M_values, LINE_COLORS, LINE_STYLES, MARKERS):
    nu = [theta_profile(eta, M, Pr)[1] for Pr in Pr_grid]
    axd.plot(Pr_grid, nu, color=c, ls=ls, marker=mk, markevery=6, markerfacecolor="white",
             ms=3.5, label=rf"$M={M:g}$")
axd.set(xlim=(0.5, 10), xlabel=r"$Pr$", ylabel=r"$-\theta'(0)$")
axd.legend(frameon=False)

for ax, tag in zip([axa, axb, axc, axd], "abcd"):
    ax.text(0.02, 0.97, f"({tag})", transform=ax.transAxes, va="top", ha="left", fontweight="bold")
save_all(fig, "fig07_multipanel")`,
  6: String.raw`"""Figure 8: the same data formatted inappropriately (left) and appropriately (right)."""
import numpy as np
from scipy.special import erfc
import matplotlib as mpl
import matplotlib.pyplot as plt
from sg_style import apply_style, save_all, LINE_COLORS, LINE_STYLES, MARKERS

apply_style()
eta = np.linspace(0, 6, 300)
M_values = [0.0, 1.0, 3.0]
x, y = np.linspace(0.02, 1, 200), np.linspace(0, 0.5, 200)
X, Y = np.meshgrid(x, y)
theta = erfc(Y / (2 * 0.25 * np.sqrt(X)))                    # illustrative field

fig = plt.figure(figsize=(7.0, 5.6))
gs = fig.add_gridspec(2, 2, left=0.09, right=0.97, top=0.93, bottom=0.09, wspace=0.38, hspace=0.45)

# ---- Inappropriate: red/green only, thin lines, tiny text, jet, unlabelled colour bar ----
with mpl.rc_context({"font.size": 5, "xtick.labelsize": 4, "ytick.labelsize": 4,
                     "lines.linewidth": 0.4, "font.family": "serif", "mathtext.fontset": "cm"}):
    ax = fig.add_subplot(gs[0, 0])
    for M, c in zip(M_values, ["red", "green", "orange"]):
        ax.plot(eta, np.exp(-np.sqrt(1 + M) * eta), color=c, label=f"M={M:g}")
    ax.legend(fontsize=4, loc="center right", frameon=True)
    ax.set_xlabel("eta"); ax.set_ylabel("f'")
    ax.set_title("Inappropriate", fontsize=8, color="#A94442", loc="left")
    ax2 = fig.add_subplot(gs[1, 0])
    im = ax2.contourf(X, Y, theta, levels=64, cmap="jet")
    fig.colorbar(im, ax=ax2)                                  # no label, no ticks control
    ax2.set_aspect(2.5)                                       # distorted aspect ratio

# ---- Appropriate: Okabe-Ito colours + line styles + markers, readable sizes, viridis ----
ax = fig.add_subplot(gs[0, 1])
for k, (M, c, ls, mk) in enumerate(zip(M_values, LINE_COLORS, LINE_STYLES, MARKERS)):
    ax.plot(eta, np.exp(-np.sqrt(1 + M) * eta), color=c, ls=ls, marker=mk, markevery=(20 * k, 60),
            markerfacecolor="white", label=rf"$M={M:g}$")
ax.legend(frameon=False)
ax.set(xlabel=r"$\eta$", ylabel=r"$f'(\eta)$", xlim=(0, 6), ylim=(0, 1.02))
ax.set_title("Appropriate", fontsize=8, color="#2E6B30", loc="left")
ax2 = fig.add_subplot(gs[1, 1])
levels = np.linspace(0, 1, 11)
cf = ax2.contourf(X, Y, theta, levels=levels, cmap="viridis")
cb = fig.colorbar(cf, ax=ax2, pad=0.02)
cb.set_label(r"$\theta$ (dimensionless)")
ax2.set(xlabel=r"$x/L$", ylabel=r"$y/L$")

save_all(fig, "fig08_good_vs_bad")`,
  7: String.raw`% fig05_lines.m  -  multi-series line plot at single-column size (3.5 x 2.6 in).
% Illustrative analytical data (NOT experimental): f'(eta) = exp(-sqrt(1+M)*eta).
% Requires R2020a or later for exportgraphics; a print-based fallback is given at the end.
clear; close all; clc;

eta = linspace(0, 6, 400);
M   = [0 1 3 8];
col = [0 114 178; 213 94 0; 0 158 115; 204 121 167] / 255;   % Okabe-Ito colours
ls  = {'-', '--', '-.', ':'};
mk  = {'o', 's', '^', 'd'};

fig = figure('Units', 'inches', 'Position', [1 1 3.5 2.6], 'Color', 'w');
ax  = axes(fig);
hold(ax, 'on');
for k = 1:numel(M)
    fp = exp(-sqrt(1 + M(k)) * eta);
    plot(ax, eta, fp, ls{k}, 'Color', col(k, :), 'LineWidth', 1.4, ...
        'Marker', mk{k}, 'MarkerSize', 4, 'MarkerFaceColor', 'w', ...
        'MarkerIndices', (20*(k-1) + 1):80:numel(eta), ...
        'DisplayName', sprintf('M = %g', M(k)));
end
set(ax, 'FontName', 'Arial', 'FontSize', 8, 'LineWidth', 0.8, 'Box', 'on', ...
        'TickDir', 'in', 'XLim', [0 6], 'YLim', [0 1.02]);
xlabel(ax, '\eta');
ylabel(ax, 'f''(\eta)');
lgd = legend(ax, 'Location', 'northeast', 'Box', 'off', 'FontSize', 7);
lgd.Title.String = 'Magnetic parameter';

exportgraphics(fig, 'fig05_lines_matlab.png', 'Resolution', 300);            % raster
exportgraphics(fig, 'fig05_lines_matlab.pdf', 'ContentType', 'vector');      % vector

% Fallback for releases before R2020a:
% set(fig, 'PaperUnits', 'inches', 'PaperSize', [3.5 2.6], 'PaperPosition', [0 0 3.5 2.6]);
% print(fig, 'fig05_lines_matlab.png', '-dpng', '-r300');
% print(fig, 'fig05_lines_matlab.pdf', '-dpdf', '-painters');`,
  8: String.raw`% fig06_contour.m  -  filled contour map with labelled isolines and a labelled colour bar.
% Illustrative field (NOT a simulation result): theta = erfc(y / (2*delta(x))), delta = 0.25*sqrt(x).
clear; close all; clc;

x = linspace(0.02, 1, 300);
y = linspace(0, 0.5, 300);
[X, Y] = meshgrid(x, y);
delta = 0.25 * sqrt(X);
theta = erfc(Y ./ (2 * delta));

fig = figure('Units', 'inches', 'Position', [1 1 3.5 2.7], 'Color', 'w');
ax  = axes(fig);
contourf(ax, X, Y, theta, 0:0.1:1, 'LineStyle', 'none');
colormap(ax, parula(10));             % parula is MATLAB's default perceptually ordered map
ax.CLim = [0 1];
hold(ax, 'on');
[C, h] = contour(ax, X, Y, theta, 0.1:0.2:0.9, 'LineColor', 'w', 'LineWidth', 0.5);
clabel(C, h, 'Color', 'w', 'FontSize', 6);

cb = colorbar(ax);
cb.Label.String = '\theta (dimensionless temperature)';
cb.Ticks = 0:0.2:1;
set(ax, 'FontName', 'Arial', 'FontSize', 8, 'LineWidth', 0.8, 'Layer', 'top', ...
        'Box', 'on', 'TickDir', 'in');
xlabel(ax, 'x/L');
ylabel(ax, 'y/L');

exportgraphics(fig, 'fig06_contour_matlab.png', 'Resolution', 300);
exportgraphics(fig, 'fig06_contour_matlab.pdf', 'ContentType', 'image', 'Resolution', 600);
% 'ContentType','image' rasterises the filled contours at 600 dpi inside the PDF, which avoids
% hairline seams between patches in some viewers while keeping axes and text sharp.`,
  9: String.raw`% fig07_multipanel.m  -  2 x 2 multi-panel figure with tiledlayout (R2019b or later).
% Illustrative analytical/numerical data (NOT experimental). Local functions at the end of a
% script file require R2016b or later; exportgraphics requires R2020a or later.
clear; close all; clc;

M   = [0 1 3 8];
col = [0 114 178; 213 94 0; 0 158 115; 204 121 167] / 255;   % colour always encodes M
ls  = {'-', '--', '-.', ':'};
mk  = {'o', 's', '^', 'd'};
eta = linspace(0, 40, 8001);

fig = figure('Units', 'inches', 'Position', [1 1 7.0 5.2], 'Color', 'w');
tl  = tiledlayout(fig, 2, 2, 'TileSpacing', 'compact', 'Padding', 'compact');

% (a) velocity: lines = analytical, markers = numerical (bvp4c)
axa = nexttile(tl); hold(axa, 'on');
e6  = linspace(0, 6, 25);
for k = 1:numel(M)
    plot(axa, eta, exp(-sqrt(1 + M(k)) * eta), ls{k}, 'Color', col(k, :), 'LineWidth', 1.4, ...
         'DisplayName', sprintf('M = %g', M(k)));
    sol = solveF(M(k), 20);
    Y   = deval(sol, e6);
    plot(axa, e6, Y(2, :), 'LineStyle', 'none', 'Marker', mk{k}, 'MarkerSize', 3.5, ...
         'Color', col(k, :), 'MarkerFaceColor', 'w', 'HandleVisibility', 'off');
end
xlim(axa, [0 6]); ylim(axa, [0 1.02]);
xlabel(axa, '\eta'); ylabel(axa, 'f''(\eta)');
legend(axa, 'Box', 'off', 'FontSize', 7);

% (b) temperature at fixed M = 1; Prandtl number encoded by line style in black
axb = nexttile(tl); hold(axb, 'on');
Pr  = [0.7 1 3 7];
for k = 1:numel(Pr)
    th = thetaProfile(eta, 1, Pr(k));
    plot(axb, eta, th, ls{k}, 'Color', 'k', 'LineWidth', 1.4, ...
         'DisplayName', sprintf('Pr = %g', Pr(k)));
end
xlim(axb, [0 8]); ylim(axb, [0 1.02]);
xlabel(axb, '\eta'); ylabel(axb, '\theta(\eta)');
legend(axb, 'Box', 'off', 'FontSize', 7);

% (c) absolute error of the numerical solution (log scale)
axc = nexttile(tl); hold(axc, 'on');
e12 = linspace(0, 12, 400);
for k = 1:numel(M)
    sol = solveF(M(k), 20);
    Y   = deval(sol, e12);
    err = abs(Y(2, :) - exp(-sqrt(1 + M(k)) * e12));
    semilogy(axc, e12, max(err, 1e-16), ls{k}, 'Color', col(k, :), 'LineWidth', 1.4, ...
             'DisplayName', sprintf('M = %g', M(k)));
end
set(axc, 'YScale', 'log'); xlim(axc, [0 12]); ylim(axc, [1e-16 1e-3]);
xlabel(axc, '\eta'); ylabel(axc, '|f''_{num} - f''_{exact}|');
legend(axc, 'Box', 'off', 'FontSize', 7, 'NumColumns', 2, 'Location', 'northwest');

% (d) reduced Nusselt number against Prandtl number
axd = nexttile(tl); hold(axd, 'on');
PrGrid = linspace(0.5, 10, 40);
for k = 1:numel(M)
    nu = zeros(size(PrGrid));
    for n = 1:numel(PrGrid)
        [~, nu(n)] = thetaProfile(eta, M(k), PrGrid(n));
    end
    plot(axd, PrGrid, nu, ls{k}, 'Color', col(k, :), 'LineWidth', 1.4, 'Marker', mk{k}, ...
         'MarkerSize', 3.5, 'MarkerFaceColor', 'w', 'MarkerIndices', 1:6:numel(PrGrid), ...
         'DisplayName', sprintf('M = %g', M(k)));
end
xlim(axd, [0.5 10]);
xlabel(axd, 'Pr'); ylabel(axd, '-\theta''(0)');
legend(axd, 'Box', 'off', 'FontSize', 7, 'Location', 'southeast');

% common formatting and panel labels
axs = [axa axb axc axd];
set(axs, 'FontName', 'Arial', 'FontSize', 8, 'LineWidth', 0.8, 'Box', 'on', 'TickDir', 'in');
tags = {'(a)', '(b)', '(c)', '(d)'};
for k = 1:4
    text(axs(k), 0.02, 0.97, tags{k}, 'Units', 'normalized', 'FontWeight', 'bold', ...
         'VerticalAlignment', 'top', 'HorizontalAlignment', 'left');
end

exportgraphics(fig, 'fig07_multipanel_matlab.png', 'Resolution', 300);
exportgraphics(fig, 'fig07_multipanel_matlab.pdf', 'ContentType', 'vector');

% ----------------------------------------------------------------- local functions
function sol = solveF(M, L)
% Solve f''' + f f'' - f'^2 - M f' = 0, f(0) = 0, f'(0) = 1, f'(L) = 0 with bvp4c.
    odefun = @(t, y) [y(2); y(3); y(2)^2 + M * y(2) - y(1) * y(3)];
    bcfun  = @(ya, yb) [ya(1); ya(2) - 1; yb(2)];
    guess  = @(t) [1 - exp(-t); exp(-t); -exp(-t)];
    sol = bvp4c(odefun, bcfun, bvpinit(linspace(0, L, 200), guess), ...
                bvpset('RelTol', 1e-8, 'AbsTol', 1e-10));
end

function [theta, Nu] = thetaProfile(eta, M, Pr)
% Isothermal-wall solution of theta'' + Pr f theta' = 0 by quadrature.
    b     = sqrt(1 + M);
    f     = (1 - exp(-b * eta)) / b;
    F     = cumtrapz(eta, f);
    w     = exp(-Pr * F);
    c     = cumtrapz(eta, w);
    theta = 1 - c / c(end);
    Nu    = 1 / c(end);            % reduced Nusselt number -theta'(0)
end`,
};

/* ------------------------------------------------------------------ */
/* Reusable components                                                 */
/* ------------------------------------------------------------------ */

const linkClass =
  "font-medium text-blue-800 underline decoration-blue-300 underline-offset-2 transition hover:text-blue-950";

function Int({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkClass} break-words`}
    >
      {children}
    </a>
  );
}

function NumberedHeading({
  id,
  num,
  children,
}: {
  id: string;
  num: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="mt-14 scroll-mt-28 border-t border-slate-200 pt-8">
      <div className="flex items-start gap-4 sm:gap-5">
        <span
          aria-hidden="true"
          className="font-serif text-4xl font-bold leading-none text-blue-200 sm:text-5xl"
        >
          {num}
        </span>
        <h2 className="pt-0.5 font-serif text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-[28px]">
          {children}
        </h2>
      </div>
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-8 flex items-center gap-2.5 font-serif text-xl font-bold text-slate-950">
      <span aria-hidden="true" className="h-5 w-1 rounded-full bg-blue-800" />
      {children}
    </h3>
  );
}

function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-[15px] leading-[1.85] text-slate-700">
          <span
            aria-hidden="true"
            className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-800"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 rounded-r-xl border-l-4 border-blue-800 bg-blue-50/70 px-5 py-4 text-[15px] leading-[1.85] text-slate-700">
      {children}
    </p>
  );
}

/** Display equation(s), set on one line each */
function Equation({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-5 flex flex-col items-center gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 px-4 py-5 font-serif text-[17px] italic text-slate-900 sm:flex-row sm:justify-center sm:gap-10">
      {children}
    </div>
  );
}

type TableRow = React.ReactNode[] | { group: string };

function DataTable({
  caption,
  headers,
  rows,
  minWidth = 640,
}: {
  caption: string;
  headers: string[];
  rows: TableRow[];
  minWidth?: number;
}) {
  return (
    <div className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="overflow-x-auto">
          <table
            className="w-full border-collapse text-left text-sm"
            style={{ minWidth }}
          >
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr className="bg-blue-950 text-white">
                {headers.map((h, headerIndex) => (
                  <th key={headerIndex} scope="col" className="px-4 py-3.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) =>
                "group" in row ? (
                  <tr key={rowIndex} className="border-b border-blue-100 bg-blue-50">
                    <th
                      scope="colgroup"
                      colSpan={headers.length}
                      className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-900"
                    >
                      {row.group}
                    </th>
                  </tr>
                ) : (
                  <tr
                    key={rowIndex}
                    className={`border-b border-slate-100 align-top ${
                      rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                    }`}
                  >
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className={`px-4 py-3 leading-relaxed ${
                          cellIndex === 0
                            ? "font-semibold text-slate-900"
                            : "text-slate-600"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
        {caption}
      </p>
    </div>
  );
}

function Figure({
  src,
  alt,
  width,
  height,
  maxW,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  maxW: string;
  caption: string;
}) {
  return (
    <figure className="my-7">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`mx-auto h-auto w-full ${maxW} rounded-lg border border-slate-200 bg-white`}
        />
      </div>
      <figcaption className="mt-2 text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}

/** Collapsible code listing (native details element, no client JavaScript) */
function CodeBlock({
  title,
  code,
  lang,
}: {
  title: string;
  code: string;
  lang: string;
}) {
  return (
    <details className="group my-6 overflow-hidden rounded-xl border border-slate-200">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-slate-50 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <span className="text-sm font-semibold text-slate-900">{title}</span>
        <span className="flex shrink-0 items-center gap-2 text-xs font-semibold text-blue-800">
          <span className="rounded-full bg-blue-100 px-2.5 py-1 text-[11px] uppercase tracking-wider text-blue-900">
            {lang}
          </span>
          <span className="hidden group-open:inline">Hide code</span>
          <span className="group-open:hidden">Show code</span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className="transition group-open:rotate-180"
          />
        </span>
      </summary>
      <pre className="max-h-[640px] overflow-auto bg-slate-900 px-5 py-5 text-[12.5px] leading-relaxed text-slate-100">
        <code>{code}</code>
      </pre>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* References                                                          */
/* ------------------------------------------------------------------ */

const referenceList: React.ReactNode[] = [
<>{"Borland, D., & Taylor, R. M., II. (2007). Rainbow color map (still) considered harmful. "}<i>{"IEEE Computer Graphics and Applications, 27"}</i>{"(2), 14–17. "}<Ext href={"https://doi.org/10.1109/MCG.2007.323435"}>{"https://doi.org/10.1109/MCG.2007.323435"}</Ext></>,
<>{"Crameri, F., Shephard, G. E., & Heron, P. J. (2020). The misuse of colour in science communication. "}<i>{"Nature Communications, 11"}</i>{", Article 5444. "}<Ext href={"https://doi.org/10.1038/s41467-020-19160-7"}>{"https://doi.org/10.1038/s41467-020-19160-7"}</Ext></>,
<>{"Crane, L. J. (1970). Flow past a stretching plate. "}<i>{"Zeitschrift für angewandte Mathematik und Physik, 21"}</i>{"(4), 645–647. "}<Ext href={"https://doi.org/10.1007/BF01587695"}>{"https://doi.org/10.1007/BF01587695"}</Ext></>,
<>{"Elsevier. (n.d.). "}<i>{"Artwork and media instructions"}</i>{" [Author guidelines]. "}<Ext href={"https://www.elsevier.com/about/policies-and-standards/author/artwork-and-media-instructions"}>{"https://www.elsevier.com/about/policies-and-standards/author/artwork-and-media-instructions"}</Ext></>,
<>{"Ghia, U., Ghia, K. N., & Shin, C. T. (1982). High-Re solutions for incompressible flow using the Navier–Stokes equations and a multigrid method. "}<i>{"Journal of Computational Physics, 48"}</i>{"(3), 387–411. "}<Ext href={"https://doi.org/10.1016/0021-9991(82"}>{"https://doi.org/10.1016/0021-9991(82)90058-4"}</Ext>{"90058-4)"}</>,
<>{"Harris, C. R., Millman, K. J., van der Walt, S. J., et al. (2020). Array programming with NumPy. "}<i>{"Nature, 585"}</i>{"(7825), 357–362. "}<Ext href={"https://doi.org/10.1038/s41586-020-2649-2"}>{"https://doi.org/10.1038/s41586-020-2649-2"}</Ext></>,
<>{"Hunter, J. D. (2007). Matplotlib: A 2D graphics environment. "}<i>{"Computing in Science & Engineering, 9"}</i>{"(3), 90–95. "}<Ext href={"https://doi.org/10.1109/MCSE.2007.55"}>{"https://doi.org/10.1109/MCSE.2007.55"}</Ext></>,
<>{"Kovesi, P. (2015). "}<i>{"Good colour maps: How to design them"}</i>{" (arXiv:1509.03700). arXiv. "}<Ext href={"https://doi.org/10.48550/arXiv.1509.03700"}>{"https://doi.org/10.48550/arXiv.1509.03700"}</Ext></>,
<>{"Machado, G. M., Oliveira, M. M., & Fernandes, L. A. F. (2009). A physiologically-based model for simulation of color vision deficiency. "}<i>{"IEEE Transactions on Visualization and Computer Graphics, 15"}</i>{"(6), 1291–1298. "}<Ext href={"https://doi.org/10.1109/TVCG.2009.113"}>{"https://doi.org/10.1109/TVCG.2009.113"}</Ext></>,
<>{"Matplotlib Development Team. (n.d.). "}<i>{"Choosing colormaps in Matplotlib"}</i>{" [Documentation]. "}<Ext href={"https://matplotlib.org/stable/users/explain/colors/colormaps.html"}>{"https://matplotlib.org/stable/users/explain/colors/colormaps.html"}</Ext></>,
<>{"MathWorks. (n.d.-a). "}<i>{"exportgraphics"}</i>{" [Documentation]. "}<Ext href={"https://www.mathworks.com/help/matlab/ref/exportgraphics.html"}>{"https://www.mathworks.com/help/matlab/ref/exportgraphics.html"}</Ext></>,
<>{"MathWorks. (n.d.-b). "}<i>{"tiledlayout"}</i>{" [Documentation]. "}<Ext href={"https://www.mathworks.com/help/matlab/ref/tiledlayout.html"}>{"https://www.mathworks.com/help/matlab/ref/tiledlayout.html"}</Ext></>,
<>{"MathWorks. (n.d.-c). "}<i>{"print"}</i>{" [Documentation]. "}<Ext href={"https://www.mathworks.com/help/matlab/ref/print.html"}>{"https://www.mathworks.com/help/matlab/ref/print.html"}</Ext></>,
<>{"Moreland, K. (2009). Diverging color maps for scientific visualization. In G. Bebis et al. (Eds.), "}<i>{"Advances in visual computing: ISVC 2009"}</i>{" (Lecture Notes in Computer Science, Vol. 5876, pp. 92–103). Springer. "}<Ext href={"https://doi.org/10.1007/978-3-642-10520-3_9"}>{"https://doi.org/10.1007/978-3-642-10520-3_9"}</Ext></>,
<>{"Nuñez, J. R., Anderton, C. R., & Renslow, R. S. (2018). Optimizing colormaps with consideration for color vision deficiency to enable accurate interpretation of scientific data. "}<i>{"PLOS ONE, 13"}</i>{"(7), Article e0199239. "}<Ext href={"https://doi.org/10.1371/journal.pone.0199239"}>{"https://doi.org/10.1371/journal.pone.0199239"}</Ext></>,
<>{"Okabe, M., & Ito, K. (2008). "}<i>{"Color universal design (CUD): How to make figures and presentations that are friendly to colorblind people"}</i>{" [Web page]. "}<Ext href={"https://jfly.uni-koeln.de/color/"}>{"https://jfly.uni-koeln.de/color/"}</Ext></>,
<>{"Raissi, M., Perdikaris, P., & Karniadakis, G. E. (2019). Physics-informed neural networks: A deep learning framework for solving forward and inverse problems involving nonlinear partial differential equations. "}<i>{"Journal of Computational Physics, 378"}</i>{", 686–707. "}<Ext href={"https://doi.org/10.1016/j.jcp.2018.10.045"}>{"https://doi.org/10.1016/j.jcp.2018.10.045"}</Ext></>,
<>{"Roache, P. J. (1994). Perspective: A method for uniform reporting of grid refinement studies. "}<i>{"Journal of Fluids Engineering, 116"}</i>{"(3), 405–413. "}<Ext href={"https://doi.org/10.1115/1.2910291"}>{"https://doi.org/10.1115/1.2910291"}</Ext></>,
<>{"Rougier, N. P., Droettboom, M., & Bourne, P. E. (2014). Ten simple rules for better figures. "}<i>{"PLOS Computational Biology, 10"}</i>{"(9), Article e1003833. "}<Ext href={"https://doi.org/10.1371/journal.pcbi.1003833"}>{"https://doi.org/10.1371/journal.pcbi.1003833"}</Ext></>,
<>{"Sandve, G. K., Nekrutenko, A., Taylor, J., & Hovig, E. (2013). Ten simple rules for reproducible computational research. "}<i>{"PLOS Computational Biology, 9"}</i>{"(10), Article e1003285. "}<Ext href={"https://doi.org/10.1371/journal.pcbi.1003285"}>{"https://doi.org/10.1371/journal.pcbi.1003285"}</Ext></>,
<>{"Thyng, K. M., Greene, C. A., Hetland, R. D., Zimmerle, H. M., & DiMarco, S. F. (2016). True colors of oceanography: Guidelines for effective and accurate colormap selection. "}<i>{"Oceanography, 29"}</i>{"(3), 9–13. "}<Ext href={"https://doi.org/10.5670/oceanog.2016.66"}>{"https://doi.org/10.5670/oceanog.2016.66"}</Ext></>,
<>{"Virtanen, P., Gommers, R., Oliphant, T. E., et al. (2020). SciPy 1.0: Fundamental algorithms for scientific computing in Python. "}<i>{"Nature Methods, 17"}</i>{"(3), 261–272. "}<Ext href={"https://doi.org/10.1038/s41592-019-0686-2"}>{"https://doi.org/10.1038/s41592-019-0686-2"}</Ext></>,
<>{"Weissgerber, T. L., Milic, N. M., Winham, S. J., & Garovic, V. D. (2015). Beyond bar and line graphs: Time for a new data presentation paradigm. "}<i>{"PLOS Biology, 13"}</i>{"(4), Article e1002128. "}<Ext href={"https://doi.org/10.1371/journal.pbio.1002128"}>{"https://doi.org/10.1371/journal.pbio.1002128"}</Ext></>,
<>{"Wong, B. (2011). Color blindness. "}<i>{"Nature Methods, 8"}</i>{"(6), 441. "}<Ext href={"https://doi.org/10.1038/nmeth.1618"}>{"https://doi.org/10.1038/nmeth.1618"}</Ext></>
];

/* ------------------------------------------------------------------ */
/* Article body                                                        */
/* ------------------------------------------------------------------ */

function ArticleBody() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-blue-100">
      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="ScholarGrid logo"
              width={40}
              height={40}
              priority
              className="h-9 w-9 object-contain"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-slate-950">
              ScholarGrid
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <Link
              href="/blog"
              className="font-semibold text-blue-800 transition hover:text-blue-950"
            >
              Knowledge Library
            </Link>
            <Link href="/#coverage" className="transition hover:text-blue-800">
              Coverage
            </Link>
            <Link href="/#topics" className="transition hover:text-blue-800">
              Topics
            </Link>
            <Link href="/#faq" className="transition hover:text-blue-800">
              FAQ
            </Link>
            <Link href="/about-us" className="transition hover:text-blue-800">
              About Us
            </Link>
          </div>

          <details className="group md:hidden">
            <summary
              aria-label="Toggle navigation"
              className="flex cursor-pointer list-none items-center rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 [&::-webkit-details-marker]:hidden"
            >
              <Menu size={20} className="group-open:hidden" />
              <X size={20} className="hidden group-open:block" />
            </summary>
            <div className="absolute left-0 right-0 top-full border-t border-slate-200 bg-white px-6 py-4 shadow-sm">
              <div className="flex flex-col gap-4 text-sm font-medium text-slate-700">
                <Link href="/">Home</Link>
                <Link href="/blog">Knowledge Library</Link>
                <Link href="/#coverage">Coverage</Link>
                <Link href="/#faq">FAQ</Link>
                <Link href="/about-us">About Us</Link>
              </div>
            </div>
          </details>
        </div>
      </nav>

      <main>
        {/* Dark article header */}
        <header className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
          <div className="mx-auto max-w-5xl px-6 pb-12 pt-9 sm:pb-14 sm:pt-12">
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex flex-wrap items-center gap-2 text-sm"
            >
              <Link href="/" className="font-medium text-blue-200 transition hover:text-white">
                Home
              </Link>
              <ChevronRight size={14} className="text-blue-300/60" aria-hidden="true" />
              <Link href="/blog" className="font-medium text-blue-200 transition hover:text-white">
                Knowledge Library
              </Link>
              <ChevronRight size={14} className="text-blue-300/60" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-white">
                Scientific Visualization
              </span>
            </nav>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Scientific Visualization
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                Academic Publishing
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime="2026-12-11">December 2026</time>
              </span>

              <span className="flex items-center gap-1.5 text-xs text-blue-200">
                <Clock size={14} aria-hidden="true" />
                30 min read
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl lg:text-[44px]">
              Publication-Ready Figures in Python and MATLAB: DPI, Colorblind
              Palettes, and Typography Rules for Top Journals
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-blue-100/90 sm:text-lg sm:leading-8">
              Raster versus vector, pixel dimensions, colorblind-safe palettes,
              and typography, with complete Python and MATLAB scripts, figure
              design for CFD and mathematical research, and a pre-submission
              checklist.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white">
                  <Image
                    src="/logo.png"
                    alt="ScholarGrid Research Team"
                    width={40}
                    height={40}
                    className="h-full w-full object-contain p-1"
                  />
                </div>

                <div>
                  <Link
                    href="/about-us"
                    className="text-sm font-bold text-white hover:underline"
                  >
                    ScholarGrid Research Team
                  </Link>
                  <p className="mt-0.5 text-xs text-blue-200">
                    Applied mathematics, scientific computing, and CFD
                  </p>
                </div>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <BookOpen size={15} aria-hidden="true" />
                All Articles
              </Link>
            </div>
          </div>
        </header>

        {/* Article layout */}
        <div
          id="article-content"
          className="mx-auto grid max-w-7xl gap-9 px-5 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-12 lg:py-12"
        >
          <article className="min-w-0">
            <NumberedHeading id="introduction" num="01">{"Introduction"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"A figure in a numerical paper is not decoration. It is the compressed form of the evidence: the curve that shows a computed profile approaching its analytical limit, the contour map that reveals where a thermal boundary layer thickens, the panel that lets a reviewer compare four parameter values at a glance. Editors and reviewers often look at the figures before they read the text, and a figure that cannot be read at its printed size forces them to accept the result on trust."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Four properties decide whether a figure does its job. "}<i>{"Readability"}</i>{" means that every label, tick, and legend entry is legible at the final printed size. "}<i>{"Consistency"}</i>{" means that the same quantity is drawn the same way in every panel and every figure of the manuscript. "}<i>{"Accessibility"}</i>{" means that the message survives for readers with colour-vision deficiency and in greyscale prints. "}<i>{"Reproducibility"}</i>{" means that the figure can be regenerated from a script and data, so that a correction takes minutes instead of an afternoon of manual editing (Sandve et al., 2013, makes this argument for computational work generally; Rougier et al., 2014, applies it to figures). The technical rules covered here, on file formats, resolution, colour, and typography, are different ways of protecting these four properties."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The article is organised as a working guide. Sections 2 to 5 explain the principles. Sections 6 and 7 apply them in Python with Matplotlib and in MATLAB, with complete scripts. Sections 8 to 11 compare the two environments, discuss figure design for computational fluid dynamics (CFD) and mathematical modelling, catalogue common mistakes, and provide a pre-submission checklist."}</p>

            <Callout><strong>{"Data and scope statement."}</strong>{" Every dataset in this article is illustrative. The curves come from closed-form similarity solutions, the contour field from an analytical expression, the cavity flow from a textbook finite-difference solver, and the surrogate-model example from synthetic noisy samples. None of them represents experimental or published research results. The Python scripts that produced the embedded figures were executed with Python 3.12.3, Matplotlib 3.11.2, NumPy 2.5.4, and SciPy 1.18.1. The MATLAB scripts in Section 7 were written to produce equivalent figures but were not executed, because MATLAB was not available in the authoring environment."}</Callout>

            <Callout><strong>{"A note on authority."}</strong>{" Journals differ in accepted formats, minimum resolutions, colour spaces, fonts, and figure widths, and these instructions change over time. Where this article quotes typical values, they are working defaults for illustration and not requirements. The artwork instructions of the target journal take precedence over everything written here."}</Callout>

            <NumberedHeading id="raster-vector" num="02">{"Understanding Raster and Vector Graphics"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"A raster image stores a rectangular grid of pixels, each with a colour value. Its detail is fixed when it is created: an image of 1050 by 780 pixels contains 819,000 samples and no more. A vector image stores geometric instructions instead, such as the end points of a line, the control points of a curve, and the outline and position of each character, and the viewer or printer draws them at whatever size is required. Because the description does not depend on a pixel grid, a vector line plot stays sharp at any magnification, whereas an enlarged raster shows stair-stepping and blurred edges."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Figure 1 shows the same line plot in both forms. Its purpose is to make the scalability difference visible: panel (b) enlarges a region of a raster rendered at 30 dpi, and the individual pixels are plainly visible, while panel (c) shows the same region drawn again at high resolution, which is what a PDF or SVG viewer does at the display size."}</p>

            <Figure src="/blogs/fig87.png" alt="Raster and vector behaviour compared for the same plot" width={2100} height={810} maxW="max-w-3xl" caption={"Figure 1. Raster and vector behaviour compared for the same plot. (a) Whole figure with the zoom region marked. (b) The region from a raster rendered at 30 dpi and enlarged with nearest-neighbour interpolation. (c) The same region re-drawn at high resolution, emulating a vector file viewed at the display size. Illustrative curves, generated by fig01_raster_vs_vector.py."} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The common formats differ in more than the raster/vector distinction. PNG is lossless and handles flat colour efficiently. TIFF is the usual archival raster format and may be compressed losslessly with LZW or ZIP. JPEG discards information to reduce file size, and the artefacts concentrate exactly where scientific figures carry meaning, at the sharp edges of lines and text. PDF is a container that can hold vector graphics, embedded fonts, and raster images together. EPS is an older PostScript-based format that some publishers still request and that cannot represent transparency. SVG is an XML-based vector format that is convenient for editing but is not accepted by every journal for submission. Table 1 summarises the trade-offs."}</p>

            <DataTable caption={"Table 1. Common scientific image formats"} headers={["Format", "Type and compression", "Strengths", "Limitations", "Suitable for"]} minWidth={940} rows={[
            [<>{"PNG"}</>, <>{"Raster. Lossless compression."}</>, <>{"Exact pixel values, transparency support, small files for flat colour, universally readable."}</>, <>{"Fixed resolution; large for photographs; no layers; may not be accepted as final artwork."}</>, <>{"Raster contour maps, screenshots, drafts, web figures."}</>],
            [<>{"TIFF"}</>, <>{"Raster. Uncompressed or lossless (LZW, ZIP)."}</>, <>{"Archival quality, widely requested for final raster artwork, supports high bit depth."}</>, <>{"Large files; no web display; fixed resolution."}</>, <>{"Microscopy, photographs, final raster heatmaps."}</>],
            [<>{"JPEG"}</>, <>{"Raster. Lossy (discrete cosine transform)."}</>, <>{"Very small files for continuous-tone photographs."}</>, <>{"Ringing and blocking around sharp edges and text; quality lost at each re-save."}</>, <>{"Photographs only, and only where permitted. Not for plots."}</>],
            [<>{"PDF"}</>, <>{"Vector and/or raster container."}</>, <>{"Embeds fonts; resolution-independent lines and text; one file for multi-panel figures."}</>, <>{"Raster layers inside keep their native resolution; viewers may show seams between filled patches."}</>, <>{"Line plots, multi-panel figures, mixed vector and image figures."}</>],
            [<>{"EPS"}</>, <>{"Vector (PostScript), may embed raster."}</>, <>{"Long-standing publisher format; predictable printing."}</>, <>{"No transparency; larger and older than PDF; font embedding can be fragile."}</>, <>{"Line art where the journal still asks for EPS."}</>],
            [<>{"SVG"}</>, <>{"Vector (XML text)."}</>, <>{"Editable in Inkscape or Illustrator; sharp on screen; text can remain text."}</>, <>{"Not accepted as a submission format by many journals; rendering varies between programs."}</>, <>{"Web publication, editing, conversion to PDF or EPS."}</>]
            ]} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The right format depends on what the figure contains. For "}<strong>{"line plots"}</strong>{", vector output (PDF, or EPS where requested) is almost always preferable, since lines and text remain sharp at any size and file sizes are small. For "}<strong>{"contour plots and heatmaps"}</strong>{", the choice is less clear. A vector file stores every filled patch as a polygon, which can produce hairline seams between patches in some viewers and very large files for fine grids. A good compromise is to keep axes and text as vector objects while rasterising only the filled field at 300 to 600 dpi, or to export the whole figure as a high-resolution TIFF or PNG if the journal asks for raster artwork. For "}<strong>{"microscopy and other photographic images"}</strong>{", use lossless TIFF or PNG at native resolution, never resample them upwards, and add scale bars as part of the image. For "}<strong>{"multi-panel figures"}</strong>{", assemble the panels in the plotting script and export one file, rather than pasting separate raster panels into a drawing program, because pasted panels drift apart in size, font, and resolution."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Dense scatter plots with hundreds of thousands of points illustrate the opposite problem. As vector graphics they produce huge files that are slow to open. Rasterising only the point layer, while leaving the axes as vector, keeps the file small and the text crisp."}</p>

            <NumberedHeading id="dpi-resolution" num="03">{"DPI, Resolution, and Physical Figure Dimensions"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The terms DPI and PPI are often used interchangeably, but they describe different things. PPI, pixels per inch, characterises an image: how many pixels it has for each inch of its intended printed size. DPI, dots per inch, characterises an output device: how many ink dots a printer can place per inch. A printer builds each image pixel from several dots, so the numbers are not equivalent. Journal instructions nevertheless almost always say “dpi” when they mean pixels per inch at final printed size, and this article follows that usage."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"The central relationship is simple. The number of pixels along one side of an image equals the resolution multiplied by the printed length of that side:"}</p>

            <Equation><span>N = DPI × W</span><span>PPI<sub>eff</sub> = N / W</span></Equation>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Here N is the pixel count along one dimension, W is the printed length in inches, and the effective resolution is what the image actually delivers at that size. Four worked examples show how this is used."}</p>

            <BulletList items={[
            <><strong>{"Required pixels."}</strong>{" A figure printed 3.5 in wide at 300 dpi needs 300 × 3.5 = 1050 pixels across. At a height of 2.6 in it needs 300 × 2.6 = 780. Matplotlib with figsize=(3.5, 2.6) and dpi=300 produced exactly 1050 × 780 pixels for Figure 5 in this article."}</>,
            <><strong>{"Effective resolution."}</strong>{" An image 1800 pixels wide placed across a 3.5 in column has an effective resolution of 1800 / 3.5 ≈ 514 ppi. Stretched across a 7.0 in double-column width, the same image delivers only 1800 / 7.0 ≈ 257 ppi."}</>,
            <><strong>{"Metadata does not add detail."}</strong>{" An image of 1050 × 780 pixels tagged as 72 dpi claims a printed size of 1050 / 72 ≈ 14.6 in by 780 / 72 ≈ 10.8 in. Re-tagging it as 300 dpi changes the claim to 3.5 × 2.6 in. The pixels are identical. The tag only states the intended size, and it is the pixel dimensions that determine what detail exists."}</>,
            <><strong>{"Upsampling does not add detail."}</strong>{" Resampling a 600 × 400 pixel image to 1800 × 1200 pixels produces 2.16 million pixels, but the information content remains that of the original 240,000 samples. Edges become smoother, not sharper, and fine structure that was not captured cannot be recovered."}</>
            ]} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Table 2 gives pixel dimensions and uncompressed file sizes for two common design widths (3.5 in and 7.0 in) at four resolutions, calculated for the aspect ratios used in this article. Uncompressed size is pixels × 3 bytes for 8-bit RGB; PNG and LZW-compressed TIFF files are usually considerably smaller for plots with flat colour. Figure 2 shows the same relationships graphically: panel (a) the pixel width needed for a 3.5 in figure at each resolution, and panel (b) how one fixed 1800 × 1200 pixel image changes its printed size with the declared resolution."}</p>

            <DataTable caption={"Table 2. Resolution, pixel dimensions and uncompressed size (8-bit RGB)"} headers={["Resolution (dpi)", "3.5 x 2.6 in: pixels", "Size (MB)", "7.0 x 5.2 in: pixels", "Size (MB)"]} minWidth={940} rows={[
            [<>{"150"}</>, <>{"525 x 390"}</>, <>{"0.6"}</>, <>{"1050 x 780"}</>, <>{"2.5"}</>],
            [<>{"300"}</>, <>{"1050 x 780"}</>, <>{"2.5"}</>, <>{"2100 x 1560"}</>, <>{"9.8"}</>],
            [<>{"600"}</>, <>{"2100 x 1560"}</>, <>{"9.8"}</>, <>{"4200 x 3120"}</>, <>{"39.3"}</>],
            [<>{"1200"}</>, <>{"4200 x 3120"}</>, <>{"39.3"}</>, <>{"8400 x 6240"}</>, <>{"157.2"}</>]
            ]} />

            <Figure src="/blogs/fig88.png" alt="Pixel dimensions and printed size" width={2100} height={900} maxW="max-w-3xl" caption={"Figure 2. Pixel dimensions and printed size. (a) Pixels required across a 3.5 in width at four resolutions, from pixels = dpi × width. (b) One image of 1800 × 1200 pixels printed at 600, 300 and 150 dpi, giving widths of 3, 6 and 12 in; only the 600 dpi version fits a 3.5 in column without being enlarged. Generated by fig02_dpi_dimensions.py."} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Publisher guidance commonly distinguishes line art, halftone (photographic) images, and combination figures, with minimum resolutions of the order of 300 dpi for halftones, higher for combinations, and several hundred to 1200 dpi for bitmapped line art (see, for example, the artwork instructions of Elsevier, n.d.). Treat such numbers as indicative. They differ between journals and between editions of the instructions, and a vector line plot has no resolution at all. The journal-specific instructions must take precedence because they also fix the accepted file types, colour space, file size limits, figure widths, font requirements, and file naming, none of which can be inferred from general recommendations."}{" Journal templates, reference styles, and figure requirements for Elsevier and IEEE are covered in our "}<Int href="/blog/formatting-guide">manuscript formatting guide</Int>{"."}</p>

            <NumberedHeading id="colorblind" num="04">{"Colorblind-Friendly Scientific Visualization"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Colour-vision deficiency is common. Roughly one man in twelve, and a far smaller fraction of women, is affected in populations of European ancestry, most often along the red-green axis (Wong, 2011). A figure that distinguishes its curves only by red versus green therefore fails for a measurable share of reviewers and readers. It also fails in greyscale prints, where saturated red and green can have almost identical luminance."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Palettes serve three different purposes, and mixing them up is a frequent source of misleading figures. "}<strong>{"Qualitative palettes"}</strong>{" label unordered categories such as separate simulation cases, and the Okabe-Ito set of eight colours was designed to remain distinguishable under the common forms of colour-vision deficiency (Okabe & Ito, 2008). "}<strong>{"Sequential palettes"}</strong>{" represent ordered magnitude from low to high, as in a temperature or speed field. They should be perceptually uniform, so that equal steps in the data correspond to equal perceived steps in colour; the design principles are discussed by Kovesi (2015), and the behaviour of widely used maps under colour-vision deficiency was evaluated by Nuñez et al. (2018). "}<strong>{"Diverging palettes"}</strong>{" represent signed quantities around a meaningful midpoint, such as residuals or vorticity, and they should be built around a neutral centre with two clearly distinct hues (Moreland, 2009). A symmetric range about zero keeps the neutral colour at zero."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Rainbow maps such as jet remain common in computational work but have well-documented problems. Their lightness varies non-monotonically, which creates apparent bands and edges where the data are smooth and can hide real structure (Borland & Taylor, 2007), and the problem extends to scientific communication generally (Crameri et al., 2020). Thyng et al. (2016) make the same case for oceanographic data. In greyscale reproduction, a rainbow map no longer has a clear ordering at all."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Figure 3 compares four palettes under normal vision, a simulated deuteranopia, and greyscale. The simulation applies the physiologically based matrix of Machado et al. (2009) to linear RGB values. It is an approximation, so it is a screening aid and not a substitute for testing with a dedicated tool or with colour-vision-deficient readers. The figure shows that the Okabe-Ito colours keep distinct hues and distinct lightness, that the red-green pairs collapse towards similar olive tones, that jet has a non-monotonic lightness profile in greyscale, and that viridis varies monotonically in lightness."}</p>

            <Figure src="/blogs/fig89.png" alt="Eight-colour samples of four palettes under normal vision, simulated deuteranopia (Machado et al., 2009, severity 1.0, applied in linear RGB), and greyscale (Rec" width={2100} height={1080} maxW="max-w-3xl" caption={"Figure 3. Eight-colour samples of four palettes under normal vision, simulated deuteranopia (Machado et al., 2009, severity 1.0, applied in linear RGB), and greyscale (Rec. 709 luminance). Okabe-Ito and viridis remain distinguishable; the red-green pairs and jet do not. Generated by fig03_color_palettes.py."} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Colour should never be the only carrier of information. "}<strong>{"Redundant encoding"}</strong>{" combines colour with line style, marker shape, direct labels, or hatching, so that every series can be identified in a black-and-white print. In contour plots and heatmaps, labelled isolines at selected levels let the reader extract values without matching colours to the bar, and the colour bar needs ticks, a label with the quantity and unit, and limits that are fixed when several panels are to be compared. Moderate numbers of discrete levels, around ten, make colour steps countable. Table 3 gives appropriate and inappropriate choices for common situations."}</p>

            <DataTable caption={"Table 3. Appropriate and inappropriate colour choices"} headers={["Situation", "Appropriate", "Inappropriate", "Reason"]} minWidth={780} rows={[
            [<>{"Several curves on one axis"}</>, <>{"Okabe-Ito colours combined with different line styles and open markers"}</>, <>{"Red, green and blue only, solid thin lines"}</>, <>{"Red and green can be confused, and the lines merge in greyscale."}</>],
            [<>{"Magnitude field (temperature, speed)"}</>, <>{"Perceptually uniform sequential map such as viridis, with a labelled colour bar"}</>, <>{"Jet or other rainbow maps"}</>, <>{"Non-monotonic lightness creates false bands and hides real structure (Borland & Taylor, 2007; Crameri et al., 2020)."}</>],
            [<>{"Signed quantity (residual, vorticity)"}</>, <>{"Diverging map centred on zero with symmetric limits, for example blue to white to red"}</>, <>{"Red-green diverging map"}</>, <>{"The midpoint carries meaning, and red-green fails for many readers."}</>],
            [<>{"Categories in a bar chart"}</>, <>{"Okabe-Ito fills with hatching or direct labels"}</>, <>{"Pastel shades of similar lightness"}</>, <>{"Categories merge when printed in greyscale."}</>],
            [<>{"Several panels sharing one quantity"}</>, <>{"Identical colour limits and map in every panel"}</>, <>{"Independent automatic limits"}</>, <>{"Equal colours would mean unequal values."}</>]
            ]} />

            <NumberedHeading id="typography" num="05">{"Professional Typography for Scientific Figures"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"A figure’s typography is judged at its final printed size. A figure drawn 7 in wide with 8 pt text and then reduced to a 3.5 in column has 4 pt text on the page, and the same applies to line widths and markers. The most reliable practice is to construct the figure at the final width, so that the sizes in the script are the sizes on paper. Matplotlib and MATLAB both measure figure dimensions in inches and font sizes in points, which makes this straightforward."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"For "}<strong>{"font family"}</strong>{", a plain sans-serif face such as Arial or Helvetica is a safe default in figures and is widely requested, though some journals prefer a serif face that matches the body text. What matters more is consistency: one family across all figures, with the same family used for text and for mathematical symbols. In Matplotlib this means configuring the mathematical text engine to use the same family; in MATLAB it means setting the font name on the axes and using the same interpreter conventions. Fonts should be embedded in PDF and EPS files, and Type 3 fonts, which some production systems handle poorly, are best avoided by requesting TrueType (Type 42) output."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4"><strong>{"Mathematical notation"}</strong>{" in labels should match the manuscript. Variables are conventionally italic (f, θ, η), while units, operators, and descriptive subscripts are upright, as in T_w for a wall temperature. Greek letters should be produced through the mathematical text engine, not through ad hoc Unicode substitution, so the glyphs exist in the chosen font. Quantities should carry units in parentheses, for example u (m s⁻¹), and dimensionless variables should be labelled as such. Whether dimensionless groups such as Re, Pr, and Nu are set in roman or italic depends on the field, and the choice should simply match the manuscript."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4"><strong>{"Legends and annotations"}</strong>{" should not compete with the data. Use short labels that contain the symbol and its value, such as M = 3, in place of descriptions such as “case 3”, remove the frame, and place the legend in empty space. Direct labels on curves often work better than a legend when there are few curves. "}<strong>{"Subplot labels"}</strong>{" (a), (b), (c) should be bold, equal in size, and placed at the same position in every panel, and they should match the references in the caption and text. Table 4 lists the working defaults used for the figures in this article, which are suggestions to adapt and not journal requirements."}</p>

            <DataTable caption={"Table 4. Working typography and line defaults at final print size"} headers={["Element", "Working default", "Note"]} minWidth={680} rows={[
            [<>{"Axis labels"}</>, <>{"8 pt"}</>, <>{"Same family as tick labels. Symbol first, unit in parentheses."}</>],
            [<>{"Tick labels"}</>, <>{"7 pt"}</>, <>{"Not below the journal minimum at final size."}</>],
            [<>{"Legend text"}</>, <>{"7 pt"}</>, <>{"No frame unless needed; place in empty space."}</>],
            [<>{"Annotations and contour labels"}</>, <>{"6 to 7 pt"}</>, <>{"Keep readable against the background."}</>],
            [<>{"Panel labels (a), (b), (c)"}</>, <>{"8 to 9 pt bold"}</>, <>{"Same position and size in every panel."}</>],
            [<>{"Plot lines"}</>, <>{"1.0 to 1.5 pt"}</>, <>{"Thicker for the primary result than for reference lines."}</>],
            [<>{"Axes and tick marks"}</>, <>{"0.6 to 0.8 pt"}</>, <>{"Thinner than data lines."}</>],
            [<>{"Markers"}</>, <>{"3.5 to 5 pt"}</>, <>{"Open markers help where points overlap."}</>]
            ]} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Figure 4 compares inappropriate and appropriate typography on the same data. Both panels are drawn at the same physical panel width, so the difference in legibility is genuine and is not an artefact of scaling. The left panel uses 4 pt labels, 0.3 pt grey lines, mixed font families, and an axis label without a symbol. The right panel uses 8 pt labels, 1.4 pt lines, a single family, and colour, line style, and marker together."}</p>

            <Figure src="/blogs/fig90.png" alt="Typography at final print size" width={2160} height={990} maxW="max-w-3xl" caption={"Figure 4. Typography at final print size. Left: inappropriate font sizes, line weights, mixed font families, and indistinguishable grey lines. Right: appropriate sizes and redundant encoding. Illustrative analytical curves; the document view is scaled to about 90% of the design size. Generated by fig04_typography.py."} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Finally, figure typography should be consistent with the manuscript. The symbols in axis labels should be the symbols in the equations, the units should follow the same convention as the text, and abbreviations should be defined once and used identically. A reviewer who has to translate between “η” in the text and “y” on an axis will wonder what else is inconsistent."}</p>

            <NumberedHeading id="python" num="06">{"Creating Publication-Quality Figures in Python"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Matplotlib (Hunter, 2007) is the primary Python library for publication figures, and it is used here with NumPy (Harris et al., 2020) and SciPy (Virtanen et al., 2020). Six practices matter most. "}<strong>{"Size the figure in inches"}</strong>{" at the final width, for example figsize=(3.5, 2.6) for a single column and (7.0, 5.2) for two columns. "}<strong>{"Separate screen and export resolution"}</strong>{": figure.dpi only affects the preview, while savefig.dpi determines the pixel dimensions of a raster export, so a 3.5 × 2.6 in figure saved at 300 dpi is 1050 × 780 pixels. "}<strong>{"Use constrained_layout=True"}</strong>{" (or tight_layout) so labels and colour bars are not clipped, and avoid bbox_inches=“tight” for final export because it changes the final dimensions by cropping. "}<strong>{"Configure fonts globally"}</strong>{", including the mathematical text engine, and embed TrueType fonts in vector files. "}<strong>{"Choose colours deliberately"}</strong>{" (Matplotlib Development Team, n.d.), using the Okabe-Ito set for qualitative data and a perceptually uniform map for fields. "}<strong>{"Export every format from the same figure object"}</strong>{" so that PNG, TIFF, PDF, and SVG cannot disagree."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Listing 1 collects these settings in a small module that the later examples import. It selects the first installed font from a preference list, so the scripts run on machines without Arial."}</p>

            <CodeBlock title="Listing 1. sg_style.py: shared style, palette and export helper" code={LISTINGS[1]} lang="Python" />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"TIFF export goes through Pillow and accepts a compression option, which is how an LZW-compressed TIFF is written:"}</p>

            <CodeBlock title="Listing 2. Exporting a lossless, compressed TIFF" code={LISTINGS[2]} lang="Python" />

            <SubHeading>{"6.1 Multi-series line plot"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Listing 3 draws four curves of the analytical profile f′(η) = exp(−√(1+M) η) for different magnetic parameters M, the closed-form solution of the stretching-sheet problem of Crane (1970) extended with a magnetic term. The data are illustrative. Figure 5 is its output at actual size, so the text and line weights are exactly as they would print in a single column. Four design choices matter. Colour comes from the Okabe-Ito set, line styles differ, and open markers are placed at staggered intervals using markevery with an offset, so that markers on different curves do not coincide. The legend has no frame and carries a title that names the parameter, and its position avoids the data. Axis labels use mathematical text for the symbols."}</p>

            <CodeBlock title="Listing 3. fig05_line_plot.py" code={LISTINGS[3]} lang="Python" />

            <Figure src="/blogs/fig91.png" alt="Single-column line plot (3.5 × 2.6 in, shown at 100%) of the illustrative analytical profile f′(η) for four values of the magnetic parameter M" width={1050} height={780} maxW="max-w-md" caption={"Figure 5. Single-column line plot (3.5 × 2.6 in, shown at 100%) of the illustrative analytical profile f′(η) for four values of the magnetic parameter M. Colour, line style and marker together identify each curve. Generated by Listing 3."} />

            <SubHeading>{"6.2 Contour map with a readable colour bar"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Listing 4 draws a filled contour map of an illustrative thermal boundary layer, θ = erfc(y / (2δ)) with δ = 0.25√x. It uses the perceptually uniform viridis map, eleven discrete levels, white labelled isolines at selected values, and a colour bar with a labelled quantity and round-number ticks. Figure 6 shows the result. The discrete levels make the colour steps countable, and the isolines allow values to be read without matching colours to the bar. In a vector PDF the filled field can show hairline seams in some viewers, so Section 2 recommended rasterising only that layer at 300 to 600 dpi if seams appear."}{" For a deeper walkthrough of contour plots and 3D scientific figures, see our guide to "}<Int href="/blog/contour-visualizations">contour plots and 3D visualizations in Python and MATLAB</Int>{"."}</p>

            <CodeBlock title="Listing 4. fig06_contour.py" code={LISTINGS[4]} lang="Python" />

            <Figure src="/blogs/fig92.png" alt="Single-column filled contour map (3.5 × 2.7 in, shown at 100%) of an illustrative dimensionless temperature field θ(x, y), with labelled isolines and a colour bar showing quantity, ticks and range" width={1050} height={810} maxW="max-w-md" caption={"Figure 6. Single-column filled contour map (3.5 × 2.7 in, shown at 100%) of an illustrative dimensionless temperature field θ(x, y), with labelled isolines and a colour bar showing quantity, ticks and range. Generated by Listing 4."} />

            <SubHeading>{"6.3 Multi-panel figure"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Multi-panel figures succeed when every panel follows the same visual grammar. Listing 5 builds a two-by-two figure for a two-column layout. Colour encodes the parameter M in panels (a), (c), and (d); panel (b), which fixes M = 1 and varies the Prandtl number, uses black lines of different styles so that colour is not used with two different meanings in one figure. Panel (a) overlays a numerical solution, obtained with scipy.integrate.solve_bvp, on the analytical profile. Panel (b) evaluates the isothermal-wall temperature profile by quadrature. Panel (c) shows the absolute error on a logarithmic axis, and panel (d) shows the reduced Nusselt number −θ′(0) against Pr. The scatter in the lower errors of panel (c), near 10⁻¹², is the solver tolerance, and the constant offset of about 10⁻⁹ for M = 0 results from imposing f′ = 0 at the truncated edge η = 20 where the exact value is e⁻²⁰. Panel labels are bold, placed identically, and match the caption in Figure 7. All data are illustrative."}</p>

            <CodeBlock title="Listing 5. fig07_multipanel.py" code={LISTINGS[5]} lang="Python" />

            <Figure src="/blogs/fig93.png" alt="Two-column multi-panel figure (design size 7.0 × 5.2 in, scaled to 93%)" width={2100} height={1560} maxW="max-w-3xl" caption={"Figure 7. Two-column multi-panel figure (design size 7.0 × 5.2 in, scaled to 93%). (a) Velocity profile f′(η): lines are analytical, markers numerical. (b) Temperature profile θ(η) at M = 1 for four Prandtl numbers. (c) Absolute error of the numerical solution against the analytical solution. (d) Reduced Nusselt number −θ′(0) against Pr. Colour encodes M in (a), (c) and (d). Illustrative data. Generated by Listing 5."} />

            <SubHeading>{"6.4 Inappropriate and appropriate formatting, side by side"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The most persuasive argument for the practices above is a direct comparison. Listing 6 renders the same line data and the same contour field twice. The left column deliberately violates the guidance: red, green and orange lines at 0.4 pt, a serif font at 5 pt with 4 pt ticks, a small legend in a frame, the jet colour map, a colour bar with no label, and a distorted aspect ratio. The right column applies the style of Listing 1. Figure 8 shows both."}</p>

            <CodeBlock title="Listing 6. fig08_good_vs_bad.py" code={LISTINGS[6]} lang="Python" />

            <Figure src="/blogs/fig94.png" alt="The same illustrative data formatted inappropriately (left) and appropriately (right)" width={2100} height={1680} maxW="max-w-3xl" caption={"Figure 8. The same illustrative data formatted inappropriately (left) and appropriately (right). Top: line plots. Bottom: contour maps. The inappropriate version combines low-contrast colours, thin lines, tiny serif text, a rainbow map without a labelled colour bar, and a distorted aspect ratio. Generated by Listing 6."} />

            <NumberedHeading id="matlab" num="07">{"Creating Publication-Quality Figures in MATLAB"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The MATLAB workflow follows the same logic with different commands. The figure size is set through the Units and Position properties, for example set(fig, ’Units’, ’inches’, ’Position’, [1 1 3.5 2.6]). Axes properties such as FontName, FontSize, LineWidth, Box, and TickDir give typographic control, and line properties such as LineWidth, Marker, MarkerSize, MarkerFaceColor, and MarkerIndices control line weight and markers. Legends should usually have the Box property turned off. The default colour map is parula, which was designed to be perceptually ordered; the turbo map, available since R2020b, improves on jet but is still a rainbow map and is not perceptually uniform, and further perceptually uniform maps such as viridis are available through add-ons rather than as built-in functions in every release. Colour is specified as RGB triplets in the range 0 to 1, so the Okabe-Ito values are divided by 255."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Multi-panel layouts are best built with tiledlayout and nexttile, introduced in R2019b, which manage spacing and shared labelling more reliably than subplot. Releases before R2019b need subplot, and the spacing then has to be adjusted manually. Contour plots use contourf for the filled map, contour for the isolines, and clabel for their labels, together with a colorbar whose Label.String property carries the quantity and unit."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Export is the most release-dependent step. The function exportgraphics, introduced in R2020a, writes raster files with a Resolution argument and vector PDF or EPS files with ContentType set to ’vector’ (MathWorks, n.d.-a). It trims the surrounding white space by default and works from the figure as displayed. For earlier releases, or when other formats such as SVG are needed, print is the alternative, with options such as ’-dpng’ and ’-r300’ for raster output, and ’-dpdf’, ’-depsc’ or ’-dsvg’ together with ’-painters’ for vector output, after setting the figure’s paper size to match its on-screen size (MathWorks, n.d.-c). The set of formats that each function supports differs between releases, so check the documentation for the installed version. Each script below includes the call appropriate to R2020a and later, and the first one shows a print-based fallback in comments."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Listings 7 to 9 reproduce the single-column line plot, the contour map, and the multi-panel figure of Section 6. They were "}<strong>{"not executed"}</strong>{" because MATLAB was unavailable, so they should be treated as unverified until run on the target release. Local functions at the end of a script file (used in Listing 9) require R2016b or later, and tiledlayout (Listing 9) requires R2019b or later (MathWorks, n.d.-b)."}</p>

            <CodeBlock title="Listing 7. fig05_lines.m (line plot)" code={LISTINGS[7]} lang="MATLAB" />

            <CodeBlock title="Listing 8. fig06_contour.m (contour map)" code={LISTINGS[8]} lang="MATLAB" />

            <CodeBlock title="Listing 9. fig07_multipanel.m (multi-panel figure)" code={LISTINGS[9]} lang="MATLAB" />

            <NumberedHeading id="python-vs-matlab" num="08">{"Python versus MATLAB: Scientific Figure Export"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Both environments can produce journal-quality figures, and the choice usually depends on the surrounding workflow, not on the final appearance. Table 5 compares them on the dimensions that matter for submission. In short, Matplotlib offers the strongest guarantees of reproducibility because the whole toolchain can be pinned and shared without a licence, while MATLAB offers a tightly integrated environment in which the export commands are concise but depend more on the release."}{" For a broader comparison beyond figure export, see our "}<Int href="/blog/python-vs-matlab-scientific-computing">Python vs MATLAB guide for scientific computing</Int>{"."}</p>

            <DataTable caption={"Table 5. Python (Matplotlib) and MATLAB figure export compared"} headers={["Aspect", "Python (Matplotlib)", "MATLAB"]} minWidth={680} rows={[
            [<>{"Figure customisation"}</>, <>{"Object-oriented API with fine control over every artist; style sheets and rcParams give global defaults. Steeper learning curve for beginners."}</>, <>{"Property-based graphics objects; the Property Inspector and live editor speed up interactive work. Some legacy behaviour differs between releases."}</>],
            [<>{"Resolution control"}</>, <>{"savefig(dpi=...) sets raster resolution; figure size is set in inches in the script."}</>, <>{"exportgraphics(Resolution=...) in R2020a and later; print(-r300) in older releases."}</>],
            [<>{"Vector export"}</>, <>{"PDF, SVG, PS/EPS through built-in backends; fonttype settings control font embedding."}</>, <>{"exportgraphics with ContentType vector (PDF, EPS); print with -painters and -dpdf, -depsc or -dsvg. Behaviour depends on the renderer and release."}</>],
            [<>{"Typography control"}</>, <>{"Font family, sizes and math text engine configurable globally; a missing font falls back with a warning."}</>, <>{"FontName, FontSize and Interpreter set per object or through groot defaults; TeX and LaTeX interpreters available."}</>],
            [<>{"Colour management"}</>, <>{"Many perceptually uniform maps built in; no built-in ICC or CMYK conversion."}</>, <>{"parula by default; other maps and colour tools vary by release or require add-ons; no automatic CMYK conversion."}</>],
            [<>{"Reproducibility"}</>, <>{"Free and scriptable; environments can be pinned (version files, containers), so results are reproducible by anyone."}</>, <>{"Scripts are reproducible for licence holders on a compatible release; behaviour may change across releases."}</>],
            [<>{"Automation and batch generation"}</>, <>{"Loops over data files, command-line scripts, headless backends such as Agg, easy integration with build tools."}</>, <>{"Loops and batch mode are supported; headless operation needs a MATLAB installation and licence on the machine."}</>],
            [<>{"Cost and access"}</>, <>{"Open source, no licence."}</>, <>{"Commercial licence, often provided by universities."}</>]
            ]} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Two points deserve emphasis. First, neither environment converts colour spaces for print on its own. If a journal asks for CMYK artwork, the conversion is usually done with a separate tool, and it can shift saturated colours, which is another reason to prefer colour sets that remain distinct after conversion. Second, reproducibility has a practical limit: figures rendered on different machines can differ slightly when the available fonts differ. Recording the font and software versions, as the scripts here do through a font fallback list and the version statement in Section 1, avoids surprises when a figure is regenerated later."}</p>

            <NumberedHeading id="cfd" num="09">{"Designing Figures for Computational Fluid Dynamics and Mathematical Research"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"CFD and mathematical modelling papers face a particular figure problem: many parameters, several fields, and a need to compare computed results with analytical or published results. The guiding principle is to make one comparison per panel, and to use the same encoding for the same quantity everywhere."}</p>

            <SubHeading>{"Profiles, parameters and dimensionless variables"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"For velocity and temperature profiles in boundary-layer problems, plot against the similarity variable η, the same axis range in every panel, and encode the principal parameter by colour (as with M in Figure 7) and a secondary parameter by line style or by separate panels. Report the truncation distance of the computational domain, since the apparent profile depends on it. Label dimensionless variables with their symbols, and define each group once in the caption or text, for example Pr for the Prandtl number and Re for the Reynolds number. Legends should read “M = 3” or “Pr = 7”, never “case 3”. Dimensional results need units on every axis, in SI notation."}</p>

            <SubHeading>{"Wall quantities"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Similarity formulations usually report wall quantities in reduced form. With the scalings of the stretching-sheet problem, the skin-friction coefficient and the local Nusselt number appear as"}</p>

            <Equation><span>C<sub>f</sub> Re<sub>x</sub><sup>1/2</sup> = −f″(0)</span><span>Nu<sub>x</sub> Re<sub>x</sub><sup>−1/2</sup> = −θ′(0)</span></Equation>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"although signs and scalings differ between papers, so the convention used must be stated. Figure 7(d) plots −θ′(0) against Pr for four values of M. Plots of these quantities against a parameter work best with lines for continuous correlations and markers for computed points, a logarithmic axis when the parameter spans decades, and identical y-axis ranges across panels that are meant to be compared."}</p>

            <SubHeading>{"Nanofluid models"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Nanofluid heat-transfer papers add a layer of ambiguity, since results depend on the base fluid, the particle material, the volume fraction, and the correlations used for effective viscosity and thermal conductivity. A figure should therefore state, in the caption or an accompanying table, which property model was used. Curves from different models belong on the same axes only if they are visibly distinguished, and the reduced quantities plotted against volume fraction should use the same scaling in every panel. No nanofluid data are shown here, because inventing results would imply findings that do not exist; the same encoding rules apply to real results."}</p>

            <SubHeading>{"Fields, streamlines and verification"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"For contour distributions of velocity or temperature, fix the colour limits across cases that are to be compared, use one perceptually uniform map, and label the quantity and unit on the colour bar. Streamlines should be thin and have arrowheads, drawn in a colour that contrasts with the map, so that they add direction without hiding magnitude. Figure 9 demonstrates this with a computed example: the lid-driven cavity at Re = 100, solved on a 65 × 65 grid by a stream-function and vorticity method (script fig09_cavity_cfd.py). Panel (a) shows speed contours with streamlines, and panel (b) the vertical profile of u at x/L = 0.5. As a verification check, the computed stream-function minimum is −0.1027 at (x/L, y/L) = (0.609, 0.734), which is close to the benchmark value of approximately −0.103 near (0.617, 0.734) reported by Ghia et al. (1982) for this problem. The agreement of the vortex-centre position and strength is the kind of evidence that a CFD figure should be accompanied by, and the comparison would normally appear as a table or an additional panel."}</p>

            <Figure src="/blogs/fig95.png" alt="Lid-driven cavity at Re = 100 computed on a 65 × 65 grid (illustrative demonstration, not research data)" width={2100} height={960} maxW="max-w-3xl" caption={"Figure 9. Lid-driven cavity at Re = 100 computed on a 65 × 65 grid (illustrative demonstration, not research data). (a) Speed |u|/U with streamlines. (b) Profile of u/U along x/L = 0.5. Colour map: viridis. Generated by fig09_cavity_cfd.py."} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Numerical-versus-analytical comparisons deserve two views: the solutions overlaid, so the reader sees agreement, and the error on a logarithmic axis, so the reader sees how good the agreement is (Figure 7a and 7c). For discretisation uncertainty, grid-convergence studies should be plotted as error against grid spacing on logarithmic axes, with the observed order of accuracy indicated, and a standard uniform reporting method such as the grid convergence index (Roache, 1994) can be shown as an uncertainty band or error bar."}</p>

            <SubHeading>{"ANN and physics-informed neural network predictions"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Predictions from artificial neural networks and physics-informed neural networks (Raissi et al., 2019) are easy to present misleadingly. An overlay of prediction on reference looks excellent at any plausible accuracy. Good practice is to distinguish training points from test locations, to plot the prediction error in a separate panel, to report a summary metric such as a relative L2 error in the caption, and to show uncertainty, for instance as the spread of an ensemble of independently trained models. Figure 10 illustrates the presentation with a stand-in: an ensemble of 300 sixth-degree polynomial fits to noisy samples of the reference profile, with a 95% ensemble band. It is "}<strong>{"not"}</strong>{" a trained network, and the noise is synthetic; it shows how to display an ensemble mean, its spread, and the error panel, and the same layout applies to real surrogate models."}</p>

            <Figure src="/blogs/fig96.png" alt="Presentation of a surrogate prediction with uncertainty (illustrative stand-in, not a trained neural network)" width={2100} height={840} maxW="max-w-3xl" caption={"Figure 10. Presentation of a surrogate prediction with uncertainty (illustrative stand-in, not a trained neural network). (a) Reference curve, noisy training samples, ensemble mean and 95% ensemble band. (b) Prediction error with the same band. Synthetic noise, fixed random seed. Generated by fig10_surrogate.py."} />

            <SubHeading>{"Avoiding overcrowding"}</SubHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"When many simulation results must be shown, split before you shrink. Use small multiples, with one parameter family per panel and shared axes. Reduce each panel to at most four or five curves. Label curves directly where possible. Move rarely needed cases to supplementary material, and provide exact values in a table when the reader will want numbers instead of shapes. If error bars or bands would clutter a panel, show them in a companion error panel. Bar charts that hide distributions are another form of overcrowding in reverse, and showing individual data points often tells the reader more (Weissgerber et al., 2015)."}</p>

            <NumberedHeading id="mistakes" num="10">{"Common Figure Preparation Mistakes"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Most rejected or queried figures fail in a small number of recurring ways, and almost all are preventable at the script stage. Table 6 lists eleven of them with their consequences and corrections. The ten simple rules of Rougier et al. (2014) cover much of the same ground in general terms."}{" Figure problems also feature among the usual causes of desk rejection, which we cover in "}<Int href="/blog/paper-rejection-reasons">common reasons manuscripts get rejected</Int>{"."}</p>

            <DataTable caption={"Table 6. Common mistakes and corrections"} headers={["Mistake", "Consequence", "Correction"]} minWidth={680} rows={[
            [<>{"Low-resolution raster"}</>, <>{"Pixelated lines and text after reduction or print."}</>, <>{"Export at the required pixel dimensions (Table 2) or use vector output; never upsample."}</>],
            [<>{"Wrong aspect ratio"}</>, <>{"Distorts perceived slopes and shapes; stretches circles."}</>, <>{"Set figsize at the target size; use equal aspect for geometric plots; never resize a finished image with unequal scales."}</>],
            [<>{"Inconsistent fonts"}</>, <>{"Mixed families and sizes between figures look careless."}</>, <>{"Set the font once in the style definition and reuse it."}</>],
            [<>{"Excessively small labels"}</>, <>{"Unreadable after reduction to column width."}</>, <>{"Design at final size and apply minimum sizes (Table 4)."}</>],
            [<>{"Poor contrast"}</>, <>{"Yellow on white, pale lines, grey on grey."}</>, <>{"Avoid yellow for lines on white; check in greyscale; thicken lines."}</>],
            [<>{"Overcrowded legends"}</>, <>{"Legend hides data or has more entries than the eye can track."}</>, <>{"Reduce curves per panel, split into panels, label directly, or move the legend outside the axes."}</>],
            [<>{"Unnecessary 3D effects"}</>, <>{"Perspective distorts values; 3D bars are hard to read."}</>, <>{"Use 2D plots or contour maps unless the third dimension is essential."}</>],
            [<>{"Distorted images"}</>, <>{"Micrographs stretched or resampled unevenly."}</>, <>{"Crop and scale uniformly; keep scale bars."}</>],
            [<>{"Unreadable colour bars"}</>, <>{"No label, unit or ticks, or too few distinguishable levels."}</>, <>{"Label quantity and unit, add ticks at round values, fix limits across panels."}</>],
            [<>{"Inconsistent panel formatting"}</>, <>{"Different tick spacing, fonts and label positions across panels."}</>, <>{"Use one plotting function and shared settings (Listing 4)."}</>],
            [<>{"Incorrect file format"}</>, <>{"JPEG for plots; rasterised text; wrong colour space."}</>, <>{"Follow the journal’s list; use PDF or EPS for line art and lossless TIFF or PNG for rasters."}</>]
            ]} />

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"Two of these deserve a further comment. Unnecessary three-dimensional effects are the most common way of making a correct number look wrong: perspective makes the front of a bar appear taller than the back, and shaded surfaces hide values behind peaks. A contour map or a set of line profiles nearly always conveys the same information more accurately. Distorted images arise when a finished raster is resized with unequal horizontal and vertical scales, which is invisible in a line plot but corrupts a micrograph or a mesh visualisation; the cure is to set the aspect ratio in the script and never to scale non-uniformly afterwards."}</p>

            <NumberedHeading id="checklist" num="11">{"Final Pre-Submission Figure Quality-Control Checklist"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The checklist in Table 7 can be applied to every figure before submission. It is intentionally redundant with earlier sections, because the cost of a missed item is a returned manuscript. Re-check the final item, the journal’s own instructions, last, since they supersede every other criterion."}</p>

            <DataTable caption={"Table 7. Figure quality-control checklist"} headers={["Check", "Criterion"]} minWidth={560} rows={[
            { group: "Resolution and format" },
            [<>{"Format"}</>, <>{"File type, colour space and file size match the journal instructions."}</>],
            [<>{"Pixel dimensions"}</>, <>{"Raster files meet the minimum dpi for their type at final size (Table 2)."}</>],
            [<>{"Vector content"}</>, <>{"Line plots are vector; text is real text or outlined consistently."}</>],
            [<>{"Fonts"}</>, <>{"Fonts are embedded and no Type 3 fonts remain."}</>],
            { group: "Dimensions" },
            [<>{"Final width"}</>, <>{"The figure is drawn at one- or two-column width, not scaled afterwards."}</>],
            [<>{"Aspect ratio"}</>, <>{"Not distorted; equal aspect where geometry matters."}</>],
            [<>{"Margins"}</>, <>{"No clipped labels, legends or colour bars; consistent white space."}</>],
            { group: "Typography" },
            [<>{"Sizes"}</>, <>{"All text meets the minimum size at final dimensions."}</>],
            [<>{"Family and notation"}</>, <>{"One font family; symbols and units match the manuscript."}</>],
            [<>{"Line weights"}</>, <>{"Data lines, axes and markers have sensible, consistent weights."}</>],
            [<>{"Panel labels"}</>, <>{"Bold, same size and position, and referenced in the caption."}</>],
            { group: "Colour and accessibility" },
            [<>{"Palette"}</>, <>{"Colour-vision-safe palette; no red-green dependence."}</>],
            [<>{"Colour maps"}</>, <>{"Perceptually uniform sequential map, diverging map only for signed data."}</>],
            [<>{"Greyscale"}</>, <>{"Figure remains interpretable in greyscale."}</>],
            [<>{"Redundant encoding"}</>, <>{"Line styles, markers or labels back up colour."}</>],
            { group: "Legends, colour bars and annotations" },
            [<>{"Legends"}</>, <>{"Short labels, no overlap with data, symbols and values included."}</>],
            [<>{"Colour bars"}</>, <>{"Quantity, unit, ticks, and shared limits across comparable panels."}</>],
            [<>{"Axes"}</>, <>{"Units shown, ranges comparable across panels, log scales labelled."}</>],
            [<>{"Uncertainty"}</>, <>{"Error bars, bands, or convergence information included where relevant."}</>],
            { group: "Captions and reproducibility" },
            [<>{"Captions"}</>, <>{"Numbered, self-contained, and define symbols, parameters, and any data source."}</>],
            [<>{"Illustrative data"}</>, <>{"Synthetic or illustrative data are labelled as such."}</>],
            [<>{"Script"}</>, <>{"A script and data regenerate every figure; versions are recorded."}</>],
            [<>{"Journal instructions"}</>, <>{"Every item above has been re-checked against the current author instructions."}</>]
            ]} />

            <NumberedHeading id="conclusion" num="12">{"Conclusion"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"Publication-ready figures follow from a few decisions made early. Build the figure at its final size, so that the numbers in the script are the numbers on the page. Choose vector output for line work and reserve raster output for images and dense fields, with pixel dimensions calculated from the required resolution. Use a colour-vision-safe palette and a perceptually uniform map, and back colour up with line styles, markers, and labels. Set one typographic style and apply it everywhere. Generate every figure from a script, and treat the journal’s artwork instructions as the final authority."}</p>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-4">{"For CFD and mathematical work the same rules carry additional weight, because the figures carry comparisons. Fixed axes, shared colour limits, explicit units and dimensionless groups, error panels next to overlays, and honest representation of uncertainty are what make a computed result checkable by someone who was not at the keyboard. The scripts that accompany this article are intended as starting points, and the reader should adapt them to the target journal’s instructions."}</p>

            <NumberedHeading id="supplementary" num="13">{"Supplementary files"}</NumberedHeading>

            <p className="text-[15px] leading-[1.9] text-slate-700 mt-5">{"The accompanying archive contains the ten figures as PNG (300 dpi), PDF and SVG; the Python scripts (sg_style.py and fig01 to fig10); and the three MATLAB scripts (fig05_lines.m, fig06_contour.m, fig07_multipanel.m). The Python scripts were executed to produce the figures; the MATLAB scripts were not executed."}</p>

            {/* FAQ */}
            <NumberedHeading id="faq" num="14">
              Frequently asked questions
            </NumberedHeading>

            <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
              {faqs.map((faq, index) => (
                <details
                  key={faq.q}
                  className="group bg-white open:bg-slate-50"
                  {...(index === 0 ? { open: true } : {})}
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left [&::-webkit-details-marker]:hidden">
                    <h3 className="font-serif text-base font-bold leading-snug text-slate-950">
                      {faq.q}
                    </h3>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-blue-800 transition group-open:rotate-180"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-[15px] leading-[1.8] text-slate-700">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>

            {/* Closing card */}
            <div className="mt-10 rounded-xl border border-blue-100 bg-blue-50/60 p-6">
              <p className="font-serif text-lg font-bold text-blue-950">
                Keep building your figure workflow
              </p>
              <p className="mt-2 text-sm leading-[1.8] text-slate-700">
                Figures are one part of a strong submission. Continue with the
                rest of the Knowledge Library for contour plots, formatting,
                and journal selection.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/blog/contour-visualizations"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Read the contour and 3D plots guide
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to Knowledge Library
                </Link>
              </div>
            </div>

            {/* References */}
            <section
              id="references"
              aria-labelledby="references-heading"
              className="mt-12 scroll-mt-28 border-t border-slate-200 pt-8"
            >
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-800">
                Further Reading
              </p>

              <h2
                id="references-heading"
                className="font-serif text-2xl font-bold text-slate-950 sm:text-3xl"
              >
                References
              </h2>

              <p className="mt-3 text-[13px] leading-relaxed text-slate-500">
                Confirm all links, DOIs, and page ranges at the source before
                citing.
              </p>

              <ul className="mt-5 space-y-3 text-[13px] leading-[1.8] text-slate-600 sm:text-sm">
                {referenceList.map((reference, index) => (
                  <li key={index} className="pl-6 -indent-6">
                    {reference}
                  </li>
                ))}
              </ul>
            </section>
          </article>

          {/* Desktop sidebar */}
          <aside className="hidden lg:block" aria-label="Article sidebar">
            <div className="sticky top-24 space-y-5">
              <nav
                aria-label="Table of contents"
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                  <List size={17} className="text-blue-800" aria-hidden="true" />
                  <p className="font-serif text-base font-bold text-slate-950">
                    In This Article
                  </p>
                </div>

                <div className="mt-3 space-y-0.5">
                  {contents.map((item, index) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="group flex items-start gap-2 rounded-md px-2 py-2 text-[12px] leading-relaxed text-slate-600 transition hover:bg-blue-50 hover:text-blue-900"
                    >
                      <span className="mt-0.5 text-[10px] font-bold text-slate-400 group-hover:text-blue-800">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{item.title}</span>
                      <ChevronRight
                        size={12}
                        aria-hidden="true"
                        className="mt-1 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  ))}
                </div>
              </nav>

              <Link
                href="/"
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-800 hover:text-blue-900"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Back to Homepage
              </Link>
            </div>
          </aside>
        </div>

        {/* Related reading */}
        <section
          aria-labelledby="related-heading"
          className="border-t border-slate-200 bg-slate-50"
        >
          <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-800">
                  Continue Exploring
                </p>
                <h2
                  id="related-heading"
                  className="mt-2 font-serif text-2xl font-bold text-slate-950"
                >
                  Related Research Guides from ScholarGrid
                </h2>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 transition hover:text-blue-950"
              >
                View All Articles
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-800 hover:shadow-sm"
                >
                  <h3 className="font-serif text-base font-bold leading-snug text-slate-950 group-hover:text-blue-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-slate-600">
                    {item.text}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800">
                    Read guide
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="ScholarGrid logo"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
              <span className="font-serif text-xl font-bold text-white">
                ScholarGrid
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-[13px] leading-[1.8]">
              A free educational publication sharing practical research
              resources, scholarly writing guidance, and publishing insights
              for researchers across disciplines.
            </p>
          </div>

          <nav aria-label="Explore ScholarGrid">
            <p className="text-sm font-semibold text-white">Explore ScholarGrid</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li><Link href="/" className="transition hover:text-white">Home</Link></li>
              <li><Link href="/blog" className="transition hover:text-white">Knowledge Library</Link></li>
              <li><Link href="/about-us" className="transition hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
              <li><Link href="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="transition hover:text-white">Terms</Link></li>
            </ul>
          </nav>

          <nav aria-label="Research resources">
            <p className="text-sm font-semibold text-white">Research Resources</p>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li><Link href={SLUG} className="transition hover:text-white">Publication-Ready Figures</Link></li>
              <li><Link href="/blog/contour-visualizations" className="transition hover:text-white">Contour Plots &amp; 3D Visualizations</Link></li>
              <li><Link href="/blog/python-vs-matlab-scientific-computing" className="transition hover:text-white">Python vs MATLAB</Link></li>
              <li><Link href="/blog/formatting-guide" className="transition hover:text-white">Formatting Guide</Link></li>
              <li><Link href="/blog/paper-rejection-reasons" className="transition hover:text-white">Why Manuscripts Get Rejected</Link></li>
              <li><Link href="/blog" className="transition hover:text-white">All Articles</Link></li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-slate-800 px-6 py-5 text-center text-xs leading-relaxed text-slate-500">
          © 2026 ScholarGrid. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleBody />
    </>
  );
}