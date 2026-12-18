import { Section, TeX } from "@/components/ToolKit";

import diagram1 from "@/assets/swift/image1.png.asset.json";
import diagram2 from "@/assets/swift/image2.jpeg.asset.json";
import diagram3 from "@/assets/swift/image3.png.asset.json";
import diagram4 from "@/assets/swift/image4.png.asset.json";
import diagram5 from "@/assets/swift/image5.png.asset.json";
import diagram6 from "@/assets/swift/image6.png.asset.json";
import diagram7 from "@/assets/swift/image7.png.asset.json";
import diagram8 from "@/assets/swift/image8.png.asset.json";
import diagram9 from "@/assets/swift/image9.png.asset.json";
import diagram10 from "@/assets/swift/image10.jpeg.asset.json";
import diagram11 from "@/assets/swift/image11.gif.asset.json";
import diagram12 from "@/assets/swift/image12.gif.asset.json";
import diagram13 from "@/assets/swift/image13.gif.asset.json";
import diagram14 from "@/assets/swift/image14.gif.asset.json";
import diagram15 from "@/assets/swift/image15.png.asset.json";
import diagram16 from "@/assets/swift/image16.png.asset.json";
import diagram17 from "@/assets/swift/image17.png.asset.json";
import diagram18 from "@/assets/swift/image18.png.asset.json";
import diagram19 from "@/assets/swift/image19.png.asset.json";
import diagram20 from "@/assets/swift/image20.png.asset.json";
import diagram21 from "@/assets/swift/image21.png.asset.json";

// Keep original figures unchanged, alongside the editable mathematics and review notes.
const diagrams = {
  1: { asset: diagram1, width: 67, height: 28, alt: "Original ion-trap geometry relation" },
  2: { asset: diagram2, width: 206, height: 206, alt: "Complex plane showing the point 4 \u2212 2i" },
  3: { asset: diagram3, width: 332, height: 332, alt: "Polar representation of 3 + 4i with magnitude 5 and angle 0.927 radians" },
  4: { asset: diagram4, width: 505, height: 127, alt: "Annotated Taylor series expansion of the exponential function" },
  5: { asset: diagram5, width: 268, height: 220, alt: "Euler\u2019s formula at 1.1 radians: 0.45 + 0.89i" },
  6: { asset: diagram6, width: 268, height: 220, alt: "Complex exponential points at different angles" },
  7: { asset: diagram7, width: 241, height: 246, alt: "Euler\u2019s formula on the unit circle with sine and cosine projections" },
  8: { asset: diagram8, width: 333, height: 307, alt: "Two sine waves and their combined waveform" },
  9: { asset: diagram9, width: 753, height: 265, alt: "Original forward Fourier transform integral" },
  10: { asset: diagram10, width: 691, height: 444, alt: "Sinc functions illustrating finite-window spectral broadening" },
  11: { asset: diagram11, width: 397, height: 256, alt: "Inverse Fourier transform in ordinary and angular frequency notation" },
  12: { asset: diagram12, width: 71, height: 42, alt: "Original sampling interval equation" },
  13: { asset: diagram13, width: 141, height: 42, alt: "Original frequency-bin spacing equation" },
  14: { asset: diagram14, width: 320, height: 45, alt: "Original discrete Fourier transform equation" },
  15: { asset: diagram15, width: 129, height: 58, alt: "Original pseudopotential well-depth expression; see author-review note" },
  16: { asset: diagram16, width: 129, height: 58, alt: "Original ion-capacity expression; see author-review note" },
  17: { asset: diagram17, width: 286, height: 94, alt: "Original low-q secular-frequency expression" },
  18: { asset: diagram18, width: 126, height: 58, alt: "Original Mathieu q parameter equation" },
  19: { asset: diagram19, width: 199, height: 94, alt: "Original low-q approximation for the Mathieu characteristic exponent" },
  20: { asset: diagram20, width: 180, height: 94, alt: "Original low-q secular-frequency equation" },
  21: { asset: diagram21, width: 778, height: 468, alt: "Hypothetical SWIFT excitation spectrum with a notch at 108.030 kHz" },
} as const;

function Diagram({ number }: { number: keyof typeof diagrams }) {
  const diagram = diagrams[number];
  // Absolute Lovable-hosted URLs also work when this static site runs on GitHub Pages.
  const url = new URL(diagram.asset.url, "https://ms-tools-library.lovable.app").href;
  return (
    <figure className="my-6 max-w-full">
      <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block max-w-full" aria-label={`Open original illustration: ${diagram.alt}`}>
        <img src={url} alt={diagram.alt} width={diagram.width} height={diagram.height}
          loading={number === 2 ? "eager" : "lazy"} fetchPriority={number === 2 ? "high" : "auto"}
          className="block h-auto max-w-full rounded-sm" />
      </a>
      <figcaption className="mt-2 text-sm text-muted-foreground">{diagram.alt}</figcaption>
    </figure>
  );
}

// Edit the prose and equations directly here.
export function SwiftArticle() {
  return (
    <div className="min-w-0">
      <p className="text-sm text-muted-foreground">By Thomas Jacobs · SWIFT article</p>
        <p className="mt-4 leading-relaxed">{"This is a topic I have wanted to tackle for a while. Whether it is due to other more urgent priorities or the fear of the challenge in understanding it, I have constantly been putting it off for months. It seemingly drops position on the to-do list, whilst I tackle other branches of mass spectrometry physics. But not today."}</p>
      <Section title="Overview">
        <p>{"Ion traps are incredible devices that function both as an ion store in which gaseous ions can be confined for a period of time and as a mass spectrometer of large mass range, variable mass resolution and high sensitivity. In order to measure ions we need to selectively excite, isolate or eject them by applying a tailored broadband electrical waveform. This is where the Stored Waveform Inverse Fourier Transform (SWIFT) technique comes in."}</p>
        <p>{"I will start with the mathematical foundations"}{", followed by the physics then finish with how this is implemented in instruments."}{" "}</p>
      </Section>
      <Section title="Real and imaginary numbers">
        <p><a className="text-primary underline" href="https://www.mathsisfun.com/numbers/complex-numbers.html">{"Complex numbers — Maths is Fun"}</a></p>
        <p>{"The numbers you interact with on a daily basis £2.50, 5, 15.8, 3,500 are all examples of real numbers. When you square them, such as "}<TeX>{"2^2"}</TeX>{", you get four; the same with "}<TeX>{"(-2)^2=4"}</TeX>{"."}</p>
        <p>{"The imaginary unit is "}<TeX>{"i"}</TeX>{", which satisfies "}<TeX>{"i^2=-1"}</TeX>{"."}</p>
        <TeX block>{"i^2=-1"}</TeX>
        <p>{"examples of imaginary number are 2.5i, -5i, 15.8i…"}</p>
        <p>{"When we combine a real number and an imaginary number we get a complex number "}</p>
        <TeX block>{"z=a+bi"}</TeX>
        <p>{"Here "}<TeX>{"a"}</TeX>{" and "}<TeX>{"b"}</TeX>{" are real numbers: "}<TeX>{"a"}</TeX>{" is the real part and "}<TeX>{"b"}</TeX>{" is the coefficient of the imaginary part."}</p>
        <p>{"Examples 2.50, 5 + 5i, 15.8i, πi"}</p>
        <p>{"A complex number can have real part equal to 0 like in the above example 15.8i, or the imaginary part equal to 0 like for 2.50."}</p>
        <Diagram number={2} />
        <p>{"The complex plane displays real numbers on the x-axis and imaginary numbers on the y-axis. A complex number can be shown as a point. Typically we use the formula"}</p>
        <TeX block>{"z=a+bi"}</TeX>
        <p><TeX>{"z^*"}</TeX>{" is the complex conjugate of "}<TeX>{"z"}</TeX>{", so for "}<TeX>{"z=a+bi"}</TeX>{", "}<TeX>{"z^*=a-bi"}</TeX>{"."}</p>
      </Section>
      <Section title="What’s the point of all of this?">
        <p>{"Imaginary numbers make it possible to solve equations with no real answers and give us a clean way to model rotations, waves and cycles. For example, you can convert "}<TeX>{"3+4i"}</TeX>{" from Cartesian coordinates to its polar form."}</p>
        <Diagram number={3} />
        <p>{"The magnitude of z, which is a measure of the size / scale of something is equal to."}</p>
        <TeX block>{"|z|=\\sqrt{a^2+b^2}"}</TeX>
        <p>{"The angle of z is called "}<TeX>{"\\arg(z)"}</TeX>{". For this first-quadrant example, "}<TeX>{"\\arg(z)=\\tan^{-1}(b/a)"}</TeX>{"; in general we use "}<TeX>{"\\operatorname{atan2}(b,a)"}</TeX>{" to choose the correct quadrant."}</p>
      </Section>
      <Section title="e">
        <p><a className="text-primary underline" href="https://www.youtube.com/@alithedazzling">{"Ali the Dazzling"}</a></p>
        <p>{"Before I go to the next part I just wanted to quickly explain e. When we plot graphs of "}<TeX>{"2x^n"}</TeX>{", if n = 2 we get a quadratic and when n = 3 we get a cubic. When we find the derivative, "}<TeX>{"\\frac{d}{dx}(2x^n)=2nx^{n-1}"}</TeX>{", so for n = 2 the derivative would be "}<TeX>{"4x"}</TeX>{", and n = 3 would give "}<TeX>{"6x^2"}</TeX>{"."}</p>
        <p>{"So where does e come from. Why does it equal 2.71828?"}</p>
        <p>{"When we have exponential functions "}</p>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"Linear and exponential growth"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"x"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"2x"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"3x"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"2"}<sup>{"x"}</sup></th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"3"}<sup>{"x"}</sup></th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"1"}</td>
            <td className="border-b px-3 py-2 align-top">{"2"}</td>
            <td className="border-b px-3 py-2 align-top">{"3"}</td>
            <td className="border-b px-3 py-2 align-top">{"2"}</td>
            <td className="border-b px-3 py-2 align-top">{"3"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"2"}</td>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
            <td className="border-b px-3 py-2 align-top">{"6"}</td>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
            <td className="border-b px-3 py-2 align-top">{"9"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"3"}</td>
            <td className="border-b px-3 py-2 align-top">{"6"}</td>
            <td className="border-b px-3 py-2 align-top">{"9"}</td>
            <td className="border-b px-3 py-2 align-top">{"8"}</td>
            <td className="border-b px-3 py-2 align-top">{"27"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
            <td className="border-b px-3 py-2 align-top">{"8"}</td>
            <td className="border-b px-3 py-2 align-top">{"12"}</td>
            <td className="border-b px-3 py-2 align-top">{"16"}</td>
            <td className="border-b px-3 py-2 align-top">{"81"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"5"}</td>
            <td className="border-b px-3 py-2 align-top">{"10"}</td>
            <td className="border-b px-3 py-2 align-top">{"15"}</td>
            <td className="border-b px-3 py-2 align-top">{"32"}</td>
            <td className="border-b px-3 py-2 align-top">{"243"}</td>
          </tr>
          </tbody></table></div>
        <p>{"When we look at the rate of growth there is a large difference between "}<TeX>{"2^x"}</TeX>{" and "}<TeX>{"3^x"}</TeX>{". ln stands for natural logarithm, so ln(x) is the time needed to grow from 1 to x with 100% continuous compounding. The derivatives are "}<TeX>{"\\frac{d}{dx}2^x=2^x\\ln 2"}</TeX>{" and "}<TeX>{"\\frac{d}{dx}3^x=3^x\\ln 3"}</TeX>{". The relative growth rates are "}<TeX>{"\\ln2\\approx0.69"}</TeX>{" and "}<TeX>{"\\ln3\\approx1.10"}</TeX>{". For "}<TeX>{"2^x"}</TeX>{", the derivative is smaller than the function, whereas for "}<TeX>{"3^x"}</TeX>{" it is larger. What happens when the relative rate of growth is exactly 1? Well, this is e! The derivative of "}<TeX>{"e^x"}</TeX>{" equals the function itself."}</p>
        <p>{"This is where e the constant is derived from."}</p>
      </Section>
      <Section title="Taylor series and Euler’s formula">
        <p><a className="text-primary underline" href="https://www.mathsisfun.com/algebra/eulers-formula.html">{"Euler’s formula — Maths is Fun"}</a></p>
        <TeX block>{"\\left(1+\\frac1n\\right)^n"}</TeX>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"Convergence towards e"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"n"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium"><TeX>{"(1+1/n)^n"}</TeX></th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"1"}</td>
            <td className="border-b px-3 py-2 align-top">{"2"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"2"}</td>
            <td className="border-b px-3 py-2 align-top">{"2.25"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"3"}</td>
            <td className="border-b px-3 py-2 align-top">{"2.370"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
            <td className="border-b px-3 py-2 align-top">{"2.441"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"∞"}</td>
            <td className="border-b px-3 py-2 align-top">{"e"}</td>
          </tr>
          </tbody></table></div>
        <p>{"As the series continues and the number tends to infinity, you get the constant e."}</p>
        <p>{"A Taylor series is an expansion of a function into an infinite sum of terms, where each term’s exponent is larger and larger like this."}</p>
        <TeX block>{"e^x=\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}=1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+\\cdots"}</TeX>
        <Diagram number={4} />
        <p>{"! is the factorial function i.e. 3! = 1 x 2 x 3, another example 4! = 1 x 2 x 3 x 4…"}</p>
        <p>{"If we expand this function with x = 2"}</p>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"Taylor series at x = 2"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Terms"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Result"}</th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1+2"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"3"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1+2+\\frac{2^{2}}{2!}"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"5"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1+2+\\frac{2^{2}}{2!}+\\frac{2^{3}}{3!}"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"6.3333..."}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1+2+\\frac{2^{2}}{2!}+\\frac{2^{3}}{3!}+\\frac{2^{4}}{4!}"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"7"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1+2+\\frac{2^{2}}{2!}+\\frac{2^{3}}{3!}+\\frac{2^{4}}{4!}+\\frac{2^{5}}{5!}"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"7.2666..."}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1+2+\\frac{2^{2}}{2!}+\\frac{2^{3}}{3!}+\\frac{2^{4}}{4!}+\\frac{2^{5}}{5!}+\\frac{2^{6}}{6!}"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"7.3555..."}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1+2+\\frac{2^{2}}{2!}+\\frac{2^{3}}{3!}+\\frac{2^{4}}{4!}+\\frac{2^{5}}{5!}+\\frac{2^{6}}{6!}+\\frac{2^{7}}{7!}"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"7.3809..."}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1+2+\\frac{2^{2}}{2!}+\\frac{2^{3}}{3!}+\\frac{2^{4}}{4!}+\\frac{2^{5}}{5!}+\\frac{2^{6}}{6!}+\\frac{2^{7}}{7!}+\\frac{2^{8}}{8!}"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"7.3873..."}</td>
          </tr>
          </tbody></table></div>
        <TeX block>{"e^2\\approx7.389056=(2.71828\\ldots)^2"}</TeX>
        <p>{"Euler put Imaginary numbers into the expression and as i"}<sup>{"2"}</sup>{" = -1 we get"}</p>
        <TeX block>{"e^{ix}=1+ix-\\frac{x^2}{2!}-\\frac{ix^3}{3!}+\\frac{x^4}{4!}+\\frac{ix^5}{5!}-\\cdots"}</TeX>
        <p>{"We can split these into two groups"}</p>
        <TeX block>{"e^{ix}=\\left(1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots\\right)+i\\left(x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots\\right)"}</TeX>
        <p>{"The first group corresponds to cos x (1 - …) and the second part to sin x (x - …)"}</p>
        <p>{"Giving us "}</p>
        <TeX block>{"e^{ix}=\\cos x+i\\sin x"}</TeX>
        <p>{"This is really useful when the angle is in radians (a full circle is "}<TeX>{"2\\pi"}</TeX>{" radians; for example, 90° is a quarter of a full circle, or "}<TeX>{"\\pi/2"}</TeX>{"). This equation produces a circle, allowing us to model rotations, waves and cycles."}</p>
        <p>{"For example when x = 1.1"}</p>
        <TeX block>{"e^{ix}=\\cos x+i\\sin x"}</TeX>
        <TeX block>{"e^{1.1i}=\\cos(1.1)+i\\sin(1.1)"}</TeX>
        <TeX block>{"e^{1.1i}\\approx0.45+0.89i"}</TeX>
        <Diagram number={5} />
        <p>{"We can also plot other points on the complex plane."}</p>
        <Diagram number={6} />
        <p>{"Plotting Euler’s formula for different angles produces a circle."}</p>
        <Diagram number={7} />
        <p>{"When we include a radius r, we can turn any point (such as "}<TeX>{"3+4i"}</TeX>{") into "}<TeX>{"re^{ix}"}</TeX>{"."}</p>
        <TeX block>{"r=\\sqrt{3^2+4^2}=\\sqrt{9+16}=5"}</TeX>
        <TeX block>{"x=\\tan^{-1}(4/3)\\approx0.927"}</TeX>
        <p>{"When x = π"}</p>
        <TeX block>{"e^{i\\pi}=\\cos\\pi+i\\sin\\pi"}</TeX>
        <TeX block>{"e^{i\\pi}=-1+i\\times0"}</TeX>
        <TeX block>{"e^{i\\pi}=-1"}</TeX>
        <p>{"This gives us the famous Euler identity, "}<TeX>{"e^{i\\pi}+1=0"}</TeX>{"."}</p>
        <p>{"Please note that the graphs and plots in my original document are thanks to mathsisfun.com. It has helped massively with my understanding of how these functions work and fit together."}</p>
      </Section>
      <Section title="Superposition of waves">
        <p>{"When waves on the beach meet, they can be either be constructive or destructive. Constructive meaning that their amplitudes add together forming a new wave "}{"with that larger amplitude. Or destructive meaning the waves are out of phase and the new wave amplitude is one minus the other."}</p>
        <p>{"When two or more waves overlap at the same point the total displacement is simply the sum of each individual wave’s displacement at that spot."}</p>
        <p>{"Another thing to take into account is phase. We could have two waves of equal amplitude but out of phase by 180°, meaning that they will cancel each other out."}</p>
        <p>{"With electrical waveforms suppose we have two different sinusoidal voltages"}</p>
        <TeX block>{"V_1(t)=2\\sin(2\\pi f_1t)"}</TeX>
        <TeX block>{"V_2(t)=2\\sin(2\\pi f_2t+\\phi)"}</TeX>
        <p>{"The principle of superposition allows us to calculate their combined voltage:"}</p>
        <TeX block>{"V_{\\mathrm{total}}(t)=V_1(t)+V_2(t)"}</TeX>
        <p>{"When we have many "}{"waveforms we want to sum them all up."}</p>
      </Section>
      <Section title="Fourier series and forward Fourier transform">
        <p>{"Again"}{","}{" I return to the YouTube channel (Ali the Dazzling) he has a great video on Fourier transform mathematics"}{", how it works and why it is so useful."}{" Additionally, mathsisfun.com has a section on Fourier series"}{" I hope I do it justice in this explanation."}</p>
        <p>{"Above I talked briefly about what happens when waves come together. But the resulting wave can look very different from the initial two waves that made it. Especially if the waves differ massively in frequency. Frequency is how many times the wave oscillates per second. "}</p>
        <Diagram number={8} />
        <p>{"The first wave could be described as "}<TeX>{"\\sin(x)"}</TeX>{" and the second wave as "}<TeX>{"\\sin(3x)/3"}</TeX>{". Combined they equal "}<TeX>{"\\sin(x)+\\sin(3x)/3"}</TeX>{". This can be pushed further: adding the odd harmonics "}<TeX>{"\\sin(5x)/5+\\sin(7x)/7+\\cdots+\\sin(199x)/199"}</TeX>{" approximates a square wave. In fact, different combinations give us different waveforms, which you can explore with the Fourier series grapher."}</p>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"Fourier wave series"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Wave"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Series"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium"><a className="text-primary underline" href="https://www.mathsisfun.com/calculus/fourier-series-graph.html">{"Fourier Series Grapher"}</a></th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"Square Wave"}</td>
            <td className="border-b px-3 py-2 align-top">{"sin(x) + sin(3x)/3 + sin(5x)/5 + ..."}</td>
            <td className="border-b px-3 py-2 align-top">{"sin((2n−1)*x)/(2n−1)"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Sawtooth"}</td>
            <td className="border-b px-3 py-2 align-top">{"sin(x) + sin(2x)/2 + sin(3x)/3 + ..."}</td>
            <td className="border-b px-3 py-2 align-top">{"sin(n*x)/n"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Pulse"}</td>
            <td className="border-b px-3 py-2 align-top">{"sin(x) + sin(2x) + sin(3x) + ..."}</td>
            <td className="border-b px-3 py-2 align-top">{"sin(n*x)*0.1"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Triangle"}</td>
            <td className="border-b px-3 py-2 align-top">{"sin(x) − sin(3x)/9 + sin(5x)/25 − ..."}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"\\frac{(-1)^{n-1}\\sin((2n-1)x)}{(2n-1)^2}"}</TeX></td>
          </tr>
          </tbody></table></div>
        <p>{"So what is Fourier transform and how does it help us?"}</p>
        <TeX block>{"H(\\omega)=\\int_{-\\infty}^{\\infty}h(t)e^{-i\\omega t}\\,dt"}</TeX>
        <Diagram number={9} />
        <p>{"Depending on whether mathematicians or engineers are using this notation, i may be replaced with j to avoid confusion with current. The signal might also be named f or h."}</p>
        <TeX block>{"h(t)=\\cos(5t)"}</TeX>
        <p>{"If we want the Fourier transform, we put our function into the place of h(t)."}</p>
        <p>{"The Fourier transform converts a time-domain signal into its complex frequency components, which contain amplitude and phase information."}</p>
        <p>{"To split it into components: (1) our function, in this case "}<TeX>{"\\cos(5t)"}</TeX>{", (2) "}<TeX>{"e^{-i\\omega t}"}</TeX>{", and (3) the integral. The function is the time-domain signal. The complex reference oscillation can be thought of as a detector, and integrating their product transforms the signal from the time domain into the frequency domain."}</p>
        <p>{"We convert "}<TeX>{"\\cos(5t)"}</TeX>{" using Euler’s equation."}</p>
        <TeX block>{"H(\\omega)=\\frac12\\int_{-\\infty}^{\\infty}(e^{i5t}+e^{-i5t})e^{-i\\omega t}\\,dt"}</TeX>
        <TeX block>{"H(\\omega)=\\frac12\\int_{-\\infty}^{\\infty}\\left(e^{i(5-\\omega)t}+e^{-i(5+\\omega)t}\\right)\\,dt"}</TeX>
        <p>{"When we integrate a complex exponential over all time, "}<TeX>{"\\int_{-\\infty}^{\\infty}e^{iat}\\,dt=2\\pi\\delta(a)"}</TeX>{", understood in the distributional sense. Delta represents an ideal impulse, not an ordinary finite-height spike. For this cosine, "}<TeX>{"H(\\omega)=\\pi[\\delta(\\omega-5)+\\delta(\\omega+5)]"}</TeX>{". With a finite observation window, the spectral peaks have sinc-like broadening. So when thinking about FT-ICR, a longer transient narrows the peaks and improves our ability to distinguish nearby frequencies."}</p>
        <Diagram number={10} />
        <p>{"So a larger integral range could be thought of as greater accuracy. Note this explanation isn’t complete, it’s a high level overview."}</p>
      </Section>
      <Section title="Inverse Fourier transform">
        <p><a className="text-primary underline" href="https://www.youtube.com/watch?v=N8RV6WT4sTY">{"Inverse Fourier transform video"}</a></p>
        <p>{"The inverse Fourier transform rebuilds an original signal or function from its frequency ingredients."}{" It goes from the frequency domain to the time domain."}</p>
        <TeX block>{"g(t)=\\int_{-\\infty}^{\\infty}G(f)e^{i2\\pi ft}\\,df=\\frac1{2\\pi}\\int_{-\\infty}^{\\infty}G(\\omega)e^{i\\omega t}\\,d\\omega"}</TeX>
        <Diagram number={11} />
        <p>{"The inverse transform rebuilds the signal from its frequency components. Note "}<TeX>{"\\omega=2\\pi f"}</TeX>{". The exponent is positive rather than negative, and the "}<TeX>{"1/(2\\pi)"}</TeX>{" factor appears when using angular frequency."}</p>
      </Section>
      <Section title="Discrete and fast Fourier transforms (DFT/FFT)">
        <p><a className="text-primary underline" href="https://www.ni.com/docs/en-US/bundle/diadem/page/genmaths/genmaths/calc_fouriertransform.htm">{"DFT and FFT — NI DIAdem documentation"}</a></p>
        <p>{"The discrete Fourier transform converts the time or spatial domain into the frequency domain."}</p>
        <p>{"The DFT of a time based signal with N samples produces a frequency range representation with also N values. "}{"As a computer cannot record a truly continuous signal and instead measure the voltage at discrete interval you get the below equation."}{" "}{"If the signal is sampled with a sampling rate of f, the time interval between the samples at "}{"Δt"}{":"}</p>
        <TeX block>{"\\Delta t=\\frac1{f_s}"}</TeX>
        <Diagram number={12} />
        <p>{"N is the total number of samples, "}<TeX>{"x_i"}</TeX>{" is the voltage at sample i, and i is the sample index. If we have a 1,000 Hz sinusoidal signal and sample it at 8,000 Hz, "}<TeX>{"1/8000"}</TeX>{" s is 125 µs, so the computer records the voltage every 125 microseconds. If we make this into a table:"}</p>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"Eight voltage samples"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Sample index "}<TeX>{"i"}</TeX></th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Time (µs)"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Voltage (V)"}</th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0.000"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"1"}</td>
            <td className="border-b px-3 py-2 align-top">{"125"}</td>
            <td className="border-b px-3 py-2 align-top">{"0.707"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"2"}</td>
            <td className="border-b px-3 py-2 align-top">{"250"}</td>
            <td className="border-b px-3 py-2 align-top">{"1.000"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"3"}</td>
            <td className="border-b px-3 py-2 align-top">{"375"}</td>
            <td className="border-b px-3 py-2 align-top">{"0.707"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
            <td className="border-b px-3 py-2 align-top">{"500"}</td>
            <td className="border-b px-3 py-2 align-top">{"0.000"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"5"}</td>
            <td className="border-b px-3 py-2 align-top">{"625"}</td>
            <td className="border-b px-3 py-2 align-top">{"−0.707"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"6"}</td>
            <td className="border-b px-3 py-2 align-top">{"750"}</td>
            <td className="border-b px-3 py-2 align-top">{"−1.000"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"7"}</td>
            <td className="border-b px-3 py-2 align-top">{"875"}</td>
            <td className="border-b px-3 py-2 align-top">{"−0.707"}</td>
          </tr>
          </tbody></table></div>
        <p>{"These are the 8 voltage values that we would feed into the Fourier transform algorithm. At a fixed recording duration, a lower sampling rate gives fewer samples and a lower Nyquist frequency, but does not by itself change the frequency-bin spacing. Frequency-bin spacing depends on the recording duration."}</p>
        <p>{"The result (X"}<sub>{"k"}</sub>{", 0 ≤ k ≤ N–1) is the frequency range representation of x"}<sub>{"i"}</sub>{". Analogous to the time interval Δt between the samples of x in the time domain, a frequency interval of Δf is produced between the components of X in the frequency domain"}</p>
        <TeX block>{"\\Delta f=\\frac{f_s}{N}=\\frac1{N\\Delta t}"}</TeX>
        <Diagram number={13} />
        <p><TeX>{"\\Delta f"}</TeX>{" is the frequency-bin spacing. To decrease it, increase the number of samples N at constant "}<TeX>{"f_s"}</TeX>{", or decrease "}<TeX>{"f_s"}</TeX>{" at constant N while still satisfying the sampling requirement. Either way, the recording duration "}<TeX>{"N/f_s"}</TeX>{" increases. Actual peak resolution also depends on the window and the signal."}</p>
        <p>{"N samples of the input signal give N complex frequency-domain values. Even for real input, "}<TeX>{"X_k"}</TeX>{" is generally complex. Amplitude and phase can also describe these frequency components."}</p>
        <p>{"This is important when designing SWIFT waveforms. Longer excitation waveforms generally allow finer frequency selectivity, which can help distinguish ions with similar secular frequencies. There is also another relationship called the Nyquist–Shannon sampling theorem. For conventional baseband sampling, the sampling rate must exceed twice the highest frequency you want to represent unambiguously. So to represent a 300 kHz excitation frequency, we would require a sampling frequency greater than 600 kHz."}</p>
        <p>{"If the N samples are x"}<sub>{"i"}</sub><sup>{" "}</sup>{"with "}{"0 ≤ i ≤ N–1, the DFT is calculated with the following formula:"}</p>
        <TeX block>{"X_k=\\sum_{i=0}^{N-1}x_i e^{-j2\\pi ki/N},\\qquad k=0,1,\\ldots,N-1"}</TeX>
        <Diagram number={14} />
        <p>{"What do each of the symbols stand for?"}</p>
        <p>{"Xk – Complex output for frequency bin k"}</p>
        <p>{"N is the total number of samples; i is the time-domain sample index; "}<TeX>{"x_i"}</TeX>{" is the voltage at sample i; j is the imaginary unit; and k is the frequency-domain bin index. The exponential is the complex reference oscillation."}</p>
        <p>{"Using Euler’s formula the DFT is rewritten as"}</p>
        <TeX block>{"X_k=\\sum_{i=0}^{N-1}x_i\\left[\\cos\\left(\\frac{2\\pi ki}{N}\\right)-j\\sin\\left(\\frac{2\\pi ki}{N}\\right)\\right]"}</TeX>
        <p>{"In which we have the real cos component and the imaginary sin component. Here we multiply the original signal by reference cosine and sine waves at a particular frequency and adding up the results. Thus telling us how much of that frequency is contained within the original signal."}</p>
      </Section>
      <Section title="Example calculation">
        <p>{"We will use the eight voltage samples that we calculated earlier."}</p>
        <TeX block>{"x=[0,\\ 0.7071,\\ 1,\\ 0.7071,\\ 0,\\ -0.7071,\\ -1,\\ -0.7071]"}</TeX>
        <p>{"We know that:"}</p>
        <TeX block>{"N=8,\\quad f_s=8000\\text{ Hz}"}</TeX>
        <p>{"We want to determine whether a 1,000 Hz frequency is present."}</p>
        <p>{"Since:"}</p>
        <TeX block>{"f_k=k\\frac{8000}{8}"}</TeX>
        <p>{"The bin representing 1,000 Hz is "}<TeX>{"k=1"}</TeX>{"."}</p>
        <p>{"Substituting into the DFT equation:"}</p>
        <TeX block>{"X_1=\\sum_{i=0}^{7}x_i e^{-j2\\pi i/8}"}</TeX>
        <p>{"Let's calculate every iteration."}</p>
        <p>{"Iteration 1: "}<TeX>{"i=0"}</TeX></p>
        <TeX block>{"0\\times e^{-j2\\pi(0)/8}=0"}</TeX>
        <p>{"Iteration 2: "}<TeX>{"i=1"}</TeX></p>
        <TeX block>{"0.7071\\times e^{-j\\pi/4}"}</TeX>
        <p>{"Using Euler's formula:"}</p>
        <TeX block>{"=0.7071(0.7071-0.7071j)"}</TeX>
        <TeX block>{"=0.5-0.5j"}</TeX>
        <p>{"Iteration 3: "}<TeX>{"i=2"}</TeX></p>
        <TeX block>{"1\\times e^{-j\\pi/2}"}</TeX>
        <TeX block>{"=1(0-j)=-j"}</TeX>
        <p>{"Repeating this for all eight samples:"}</p>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"DFT calculation for k = 1"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Sample index "}<TeX>{"i"}</TeX></th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Voltage "}<TeX>{"x_i"}</TeX></th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Complex reference"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Product"}</th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"1"}</TeX></td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"0"}</TeX></td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"1"}</td>
            <td className="border-b px-3 py-2 align-top">{"0.7071"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"0.7071-0.7071j"}</TeX></td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"0.5-0.5j"}</TeX></td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"2"}</td>
            <td className="border-b px-3 py-2 align-top">{"1"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-j"}</TeX></td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-j"}</TeX></td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"3"}</td>
            <td className="border-b px-3 py-2 align-top">{"0.7071"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-0.7071-0.7071j"}</TeX></td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-0.5-0.5j"}</TeX></td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-1"}</TeX></td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"0"}</TeX></td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"5"}</td>
            <td className="border-b px-3 py-2 align-top">{"−0.7071"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-0.7071+0.7071j"}</TeX></td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"0.5-0.5j"}</TeX></td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"6"}</td>
            <td className="border-b px-3 py-2 align-top">{"−1"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"j"}</TeX></td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-j"}</TeX></td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"7"}</td>
            <td className="border-b px-3 py-2 align-top">{"−0.7071"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"0.7071+0.7071j"}</TeX></td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-0.5-0.5j"}</TeX></td>
          </tr>
          </tbody></table></div>
        <p>{"Adding all of the real and imaginary values separately:"}</p>
        <TeX block>{"X_1=0-4j"}</TeX>
        <TeX block>{"|X_1|=\\sqrt{0^2+(-4)^2}=4"}</TeX>
        <p>{"To obtain the physical amplitude of our sinusoidal voltage using a one-sided amplitude spectrum, we normalise:"}</p>
        <TeX block>{"A_1=\\frac{2|X_1|}{N}"}</TeX>
        <TeX block>{"A_1=\\frac{2\\times4}{8}=\\boxed{1\\text{ V}}"}</TeX>
        <p>{"And the phase relative to a cosine reference is:"}</p>
        <TeX block>{"\\phi=-90^\\circ"}</TeX>
        <p>{"We have successfully recovered a sinusoidal voltage with a frequency of 1,000 Hz and an amplitude of 1 V."}</p>
      </Section>
      <Section title="Repeating the calculation for every frequency">
        <p>{"When the computer performs the DFT, it calculates every value of "}<TeX>{"k"}</TeX>{", not just "}<TeX>{"k=1"}</TeX>{"."}</p>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"DFT frequency bins"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Bin "}<TeX>{"k"}</TeX></th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Frequency (Hz)"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"DFT output "}<TeX>{"X_k"}</TeX></th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Magnitude"}</th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"1"}</td>
            <td className="border-b px-3 py-2 align-top">{"1,000"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"-4j"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"2"}</td>
            <td className="border-b px-3 py-2 align-top">{"2,000"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"3"}</td>
            <td className="border-b px-3 py-2 align-top">{"3,000"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
            <td className="border-b px-3 py-2 align-top">{"4,000 (Nyquist)"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"5"}</td>
            <td className="border-b px-3 py-2 align-top">{"−3,000"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"6"}</td>
            <td className="border-b px-3 py-2 align-top">{"−2,000"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
            <td className="border-b px-3 py-2 align-top">{"0"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"7"}</td>
            <td className="border-b px-3 py-2 align-top">{"−1,000"}</td>
            <td className="border-b px-3 py-2 align-top"><TeX>{"+4j"}</TeX></td>
            <td className="border-b px-3 py-2 align-top">{"4"}</td>
          </tr>
          </tbody></table></div>
      </Section>
      <Section title="Two-sided DFT magnitude spectrum">
        <p>{"The two-sided DFT magnitude spectrum has peaks at −1 kHz and +1 kHz, each with magnitude 4. For this real sinusoid, these are the conjugate pair describing the same oscillation, not two independent physical tones."}</p>
      </Section>
      <Section title="Fast Fourier Transform (FFT)">
        <p>{"The direct DFT calculation for N samples requires approximately "}<TeX>{"N^2"}</TeX>{" complex operations and can be time intensive. Imagine 1,024 samples: squaring that gives 1,048,576 sample-frequency terms."}</p>
        <p>{"However, there is symmetry within the DFT. For a radix-2 FFT, each DFT of N data points can be found by combining two DFTs of half the data. Each half-size direct DFT takes one quarter of the original work; the two together take half, before the combination step. Repeating this decomposition is what makes the FFT efficient."}</p>
        <p>{"So rather than "}<TeX>{"N^2"}</TeX>{", an FFT can be calculated with approximately "}<TeX>{"N\\log_2N"}</TeX>{" operations. The FFT computes the same DFT, but much faster. Memory use depends on the implementation; a direct DFT does not inherently require more memory. DIAdem chooses a method depending on the number of samples and can also process sequences whose lengths are not powers of two."}</p>
        <p>{"Now we have the mathematical foundations, it’s time to look at the physics. How does all of this relate to the Mathieu equations, ion trap stability and ultimately decide whether an ion is trapped, ejected or undergoes excitation and then fragmentation."}</p>
      </Section>
      <h2 className="mt-10 font-serif text-2xl text-foreground">Physics</h2>
      <Section title="Secular motion and mass-dependent frequencies">
        <p>{"Building on the quadrupole mass filtering tool page. Suppose we are running a single reaction monitoring"}{" (SRM)"}{" experiment but with a quadrupole ion trap"}{" (QIT)"}{". We want to select the initial parent ion that will undergo fragmentation and remove all the other ions. Let’s say there are 5 ions currently in the ion trap, each ion has a different secular oscillation frequency, determined by "}{"its"}{" mass to charge ratio and the trapping conditions. "}</p>
        <p>{"When an ion is trapped within an ion trap, it has fast RF micromotion superimposed on a slower overall oscillation back and forth across the trap. This slower secular motion is different from the much faster RF drive frequency applied to the trap electrodes. Supplemental excitation can be applied to the end caps of a three-dimensional QIT to excite ions with a specific m/z; a linear ion trap uses a different electrode geometry."}</p>
        <p>{"Going back to the Mathieu parameters."}</p>
        <p>{"The fundamental secular frequency is "}</p>
        <TeX block>{"\\omega_{\\mathrm{sec}}=\\frac{\\beta\\Omega}{2},\\qquad f_{\\mathrm{sec}}=\\frac{\\beta f_{\\mathrm{RF}}}{2}=\\frac{\\beta\\Omega}{4\\pi}"}</TeX>
        <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">{"Here Ω and ωsec are angular frequencies in rad/s, whereas fRF and fsec are frequencies in Hz. The low-q expression for β is an approximation, not the exact Mathieu solution."}</p>
        <p>{"where "}</p>
        <TeX block>{"\\beta\\approx\\sqrt{a+\\frac{q^2}{2}}"}</TeX>
        <p>{"Back to our parent ion. We want to keep that ion and remove the others, but rather than manually designing a complicated voltage signal that will eject four ions simultaneously, "}{"we can start with a desired frequency spectrum and construct the corresponding electrical waveform."}{" "}</p>
        <p>{"We know the frequency of interest, so we form the excitation voltage waveform from all the other frequencies within the selected excitation band. This synthesised voltage waveform can be applied for a chosen period of time, such as 80 µs, causing resonant ion ejection. That is a separate duration example; the hypothetical isolation experiment below uses 20 ms."}</p>
        <p>{"Note that the voltage waveform can be calculated on a computer, stored in memory, converted into an analogue voltage using a digital to analogue converter, amplified and applied to the appropriate ion trap excitation electrodes. The unwanted ions absorb energy through resonant excitation, their "}{"oscillations"}{" amplitude increases until they are ejected from the trap."}</p>
      </Section>
      <Section title="Inverse fast Fourier transform and excitation">
        <p>{"But a computer cannot store a continuous waveform containing an infinite number of different points, it must represent the waveform using a discrete numerical sample. The inverse fast Fourier transform can be used to do this."}</p>
        <p>{"There is "}{"much "}{"more to account for such as collisional damping, space charge, frequency shifts, excitation amplitude, finite waveform duration and phase optimisation to limit peak voltage. Removing a frequency component mathematically does not automatically guarantee perfect ion isolation experimentally."}</p>
        <p>{"In an ion trap, the effective electrical confinement can behave somewhat like a spring, although its effective stiffness also depends on the ion mass, charge and trapping field."}</p>
        <p>{"The instantaneous power transferred to an ion by an electric field is "}<TeX>{"P(t)=Q\\mathbf{E}(t)\\cdot\\mathbf{v}(t)"}</TeX>{". Q is the ion charge, E the electric field and v the ion velocity. When the excitation is appropriately phased relative to the ion’s motion, the field repeatedly performs positive work on the ion. The ion gains kinetic energy and its oscillation amplitude increases."}</p>
        <p>{"Moderate resonant excitation can increase ion kinetic energy and promote collision induced dissociation (CID). Stronger or longer excitation can cause an ion to leave the trapping region or collide with an electrode."}</p>
      </Section>
      <Section title="The pendulum and Floquet theory">
        <p>{"Floquet theory is a mathematical framework for "}{"solving differential equations whose coefficients vary with time. It is particularly useful for quadrupoles and ion traps because the applied RF electric field is "}{"continuously oscillating."}</p>
        <p>{"So if we start with the Mathieu equation"}</p>
        <TeX block>{"\\frac{d^2u}{d\\xi^2}+[a-2q\\cos(2\\xi)]u=0"}</TeX>
        <p>{"Where:"}</p>
        <p><TeX>{"u"}</TeX>{" = ion displacement."}</p>
        <p><TeX>{"a"}</TeX>{" = Mathieu parameter associated with the DC voltage."}</p>
        <p><TeX>{"q"}</TeX>{" = Mathieu parameter associated with the RF voltage."}</p>
        <p><TeX>{"\\xi=\\Omega t/2"}</TeX>{" = dimensionless time. Here ξ is a time coordinate, not the damping ratio sometimes denoted by ζ in other second-order equations."}</p>
        <p><TeX>{"\\Omega"}</TeX>{" = RF angular frequency."}</p>
        <p>{"Floquet’s theorem tells us that a solution can be expressed in the form "}</p>
        <TeX block>{"u(\\xi)=e^{j\\beta\\xi}P(\\xi)"}</TeX>
        <p>{"Here "}<TeX>{"P(\\xi)"}</TeX>{" is periodic and β is the Mathieu characteristic exponent, which depends on a and q. Inside a stability region, β is real and the solutions are bounded; stability boundaries need separate care. When β has a non-zero imaginary component, an exponentially growing solution exists, indicating instability."}</p>
        <p>{"Floquet theory allows us to describe ion motion in terms of two components, their secular motion and RF micromotion. Which gives their combined ion trajectory."}</p>
      </Section>
      <Section title="The low-q approximation">
        <p>{"In quadrupole ion traps, the low-q approximation, also known as the pseudopotential or adiabatic approximation, simplifies the trapped-ion trajectory when "}<TeX>{"|q|\\ll1"}</TeX>{". A value such as q = 0.3 is useful for an approximate calculation, but is not small enough to assume that the error is negligible for narrow isolation."}</p>
        <p>{"Normally an ion’s motion inside an oscillating radio-frequency (RF) electric field is governed by the exact Mathieu differential equations, which lack simple, closed form analytical solutions. So when q is small, the ion’s motion separates cleanly into two distinct timescales, allowing physicists and chemists to treat the oscillating RF trap as a simple, static harmonic potential well."}</p>
      </Section>
      <Section title="Pseudopotential well depth">
        <p>{"One bit of theory about ion traps I haven’t mentioned is the pseudopotential well depths. Pseudopotential well is defined by this equation."}</p>
        <TeX block>{"D_z=\\frac{eV^2}{4m r_0^2\\omega^2}"}</TeX>
        <Diagram number={15} />
        <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">{"Author review: this source expression uses a voltage-equivalent well depth convention. An energy must have units of joules (or eV), and the geometry, RF amplitude and angular-frequency conventions need to be specified before using it quantitatively."}</p>
        <p>{"The overall dimensions of the ion trap are defined as the radius of the trap is related to its length by "}</p>
        <TeX block>{"r_0^2=2z_0^2"}</TeX>
        <Diagram number={1} />
        <p>{"At fixed RF amplitude and frequency, reducing the characteristic trap dimensions increases the pseudopotential depth. This does not by itself guarantee higher mass resolution. Miniaturisation also introduces trade-offs, including space-charge effects."}</p>
        <TeX block>{"N_{\\max}=\\frac{3\\varepsilon_0 V^2}{4m r_0^2\\omega^2}"}</TeX>
        <Diagram number={16} />
        <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">{"Author review: the supplied Nmax expression is retained for reference but is not dimensionally a dimensionless ion count as written. Please provide the original source and trapping assumptions before treating it as a capacity formula."}</p>
        <p>{"As the ion trap size is reduced, the number of ions stored in that trap is generally reduced. My source notes give illustrative capacities of "}<TeX>{"10^6"}</TeX>{"–"}<TeX>{"10^7"}</TeX>{" ions for a 1 cm trap and roughly "}<TeX>{"10^5"}</TeX>{" ions for a 1 mm trap; these need a citation and are not universal limits. Just an interesting side note, some engineers address this problem with arrays of multiple ion traps."}</p>
        <TeX block>{"f_{\\mathrm{sec}}\\approx\\frac{QV_{\\mathrm{RF}}}{2\\sqrt2\\,\\pi^2 m r_0^2f_{\\mathrm{RF}}}"}</TeX>
        <Diagram number={17} />
        <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">{"This frequency expression uses the same q = 4QV/(m r₀²Ω²) convention as the worked example below. The numerical prefactor depends on electrode geometry and the definition of the applied voltage."}</p>
        <p>{"Under trapping conditions lower m/z ions generally have higher radial secular frequencies than higher m/z ions within the same first region RF only trap."}</p>
      </Section>
      <Section title="Worked example">
        <p>{"To put theory into practice, here is a worked example for an ion at 180 m/z."}</p>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"Ion-trap example parameters"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Parameter"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Value"}</th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"RF frequency"}</td>
            <td className="border-b px-3 py-2 align-top">{"1 MHz"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Inscribed radius r"}<sub>{"0"}</sub></td>
            <td className="border-b px-3 py-2 align-top">{"4mm"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"RF amplitude per rod pair"}</td>
            <td className="border-b px-3 py-2 align-top">{"88.38 V peak"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"DC voltage"}</td>
            <td className="border-b px-3 py-2 align-top">{"0 V"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Ion charge"}</td>
            <td className="border-b px-3 py-2 align-top">{"+1"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Target m/z"}</td>
            <td className="border-b px-3 py-2 align-top">{"180"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Target Mathieu q"}</td>
            <td className="border-b px-3 py-2 align-top">{"0.300"}</td>
          </tr>
          </tbody></table></div>
        <p>{"The ion’s mass is approximately "}<TeX>{"2.99\\times10^{-25}"}</TeX>{" kg."}</p>
        <p>{"RF angular frequency "}<TeX>{"\\Omega=2\\pi\\times10^6\\ \\mathrm{rad\\,s^{-1}}"}</TeX>{"."}</p>
        <p>{"Putting these numbers into the Mathieu parameter equation"}</p>
        <TeX block>{"q=\\frac{4eV}{m r_0^2\\Omega^2}"}</TeX>
        <Diagram number={18} />
        <TeX block>{"|q|=\\frac{4(1.602176634\\times10^{-19})(88.38)}{(180\\times1.66053906660\\times10^{-27})(0.004)^2(2\\pi\\times10^6)^2}\\approx0.300"}</TeX>
        <p>{"|q| ~ 0.3"}</p>
        <p>{"If we assume there is no DC voltage, then a is 0."}</p>
        <TeX block>{"\\beta\\approx\\sqrt{a+q^2/2}"}</TeX>
        <Diagram number={19} />
        <p>{"So "}<TeX>{"\\beta\\approx0.3/\\sqrt2=0.21213"}</TeX>{"."}</p>
        <TeX block>{"f_{\\mathrm{sec}}\\approx\\frac{|q|f_{\\mathrm{RF}}}{2\\sqrt2}"}</TeX>
        <Diagram number={20} />
        <p>{"Plugging in |q| and the RF frequency gives fsec ≈ 106.066 kHz. A more accurate numerical solution of the Mathieu equation gives fsec ≈ 108.030 kHz. Though this looks like a minor difference, 1,964 Hz is a problem if we care about unit-mass resolution."}</p>
        <p>{"Instead the Runge-Kutta integration is used and avoids relying on the low-q approximation. I won’t go into this as it’s still understandable how we got our frequency."}</p>
        <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">{"For this example, q is defined using the stated quadrupole convention. Applying it to a three-dimensional QIT requires the appropriate radial/axial parameters and voltage definitions; those are not interchangeable with a linear trap."}</p>
      </Section>
      <Section title="Implementation">
        <p>{"This is a hypothetical SWIFT experiment to isolate m/z 180 from an ion population ranging from m/z 100 – 300"}</p>
        <p>{"The objectives:"}</p>
        <p>{"Retain precursor ions at m/z 180"}</p>
        <p>{"Eject unwanted ions between m/z 100 and 300"}</p>
        <p>{"Aim for unit mass isolation"}</p>
        <p>{"Use a waveform duration of 20 ms"}</p>
        <p>{"Minimise the maximum instantaneous excitation voltage."}</p>
        <p>{"Using the Mathieu solution from earlier, we can calculate the secular frequencies of ions immediately surrounding the precursor."}</p>
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"Secular frequencies near m/z 180"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"m/z"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Secular frequency"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Desired outcome"}</th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"179"}</td>
            <td className="border-b px-3 py-2 align-top">{"108.656 kHz"}</td>
            <td className="border-b px-3 py-2 align-top">{"Eject"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"179.5"}</td>
            <td className="border-b px-3 py-2 align-top">{"108.342 kHz"}</td>
            <td className="border-b px-3 py-2 align-top">{"Protect nominal boundary"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"180"}</td>
            <td className="border-b px-3 py-2 align-top">{"108.030 kHz"}</td>
            <td className="border-b px-3 py-2 align-top">{"Retain"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"180.5"}</td>
            <td className="border-b px-3 py-2 align-top">{"107.719 kHz"}</td>
            <td className="border-b px-3 py-2 align-top">{"Protect nominal boundary"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"181"}</td>
            <td className="border-b px-3 py-2 align-top">{"107.410 kHz"}</td>
            <td className="border-b px-3 py-2 align-top">{"Eject"}</td>
          </tr>
          </tbody></table></div>
        <p>{"The difference in secular frequency between adjacent nominal masses near m/z 180 is approximately 623 Hz per unit of m/z. A notch of around 700 Hz is an illustrative choice for protecting singly charged ions under these trapping conditions; the nominal ±0.5 m/z boundaries span about 623 Hz. Finite-duration excitation and the ion response determine the practical isolation profile."}</p>
        <p>{"In the original document, the illustrative magnitude spectrum is zero below 60 kHz, zero within 350 Hz of 108.030 kHz, one elsewhere in the 60–220 kHz band, and zero above 220 kHz. This is a hypothetical design spectrum, not a measured result."}</p>
        <Diagram number={21} />
      </Section>
      <Section title="Phase modulation">
        <p>{"We also need to define the phase. Why is this necessary?"}</p>
        <p>{"If left unmodulated, all frequencies can add up coherently at once, creating huge voltage spikes which can cause problems for the digital-to-analogue converter, amplifier and excitation electrodes. This can cause electrical breakdown. Phase also influences when excitation energy is concentrated inside the waveform window. Spreading it out keeps the waveform energy distributed over the excitation pulse instead of collapsing into a narrow impulse. Changing phase alone does not change the assigned DFT-bin magnitudes, but the finite-duration waveform, windowing and hardware response can produce ripples, dropouts or non-uniform excitation between bins."}</p>
        <p>{"To get around this, a chirp like phase is used. This spreads excitation across time for a relatively flat power profile. "}</p>
        <p>{"Using this equation"}</p>
        <TeX block>{"V_n=\\operatorname{IFFT}\\{A_k e^{i\\phi_k}\\}"}</TeX>
        <p>{"There is a large reduction in peak to RMS voltage ratio."}</p>
        <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">{"For a real DAC waveform, the frequency coefficients must obey conjugate symmetry. The inverse transform also needs a stated normalisation and voltage scaling; phase optimisation does not by itself set the excitation voltage."}</p>
      </Section>
      <Section title="Electronics">
        <p>Computer / instrument software — This specifies m/z, notch and waveform duration.</p>
        <p>Waveform calculation — Mathieu solver and inverse FFT.</p>
        <p>FPGA and waveform memory — Stores samples and controls timing.</p>
        <p>Digital-to-analogue converter (DAC) — Generates analogue excitation. Note there’s work on square waveforms being used.</p>
        <p>Reconstruction filter — Suppresses unwanted DAC images. (There’s a lot more to this.)</p>
        <p>Amplifier and coupling network — This sets the voltage and combines the excitation with the main 1 MHz RF.</p>
        <p>{"Finally the linear ion trap"}</p>
      </Section>
      <Section title="Hardware required">
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"Hardware required"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Component"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Function"}</th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"Computer or microcontroller"}</td>
            <td className="border-b px-3 py-2 align-top">{"Defines the experiment and calculates waveforms"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"FPGA"}</td>
            <td className="border-b px-3 py-2 align-top">{"Provides deterministic timing and waveform playback"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"RAM"}</td>
            <td className="border-b px-3 py-2 align-top">{"Stores precalculated waveform samples"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"DAC"}</td>
            <td className="border-b px-3 py-2 align-top">{"Converts digital samples into real voltages"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Reconstruction filter"}</td>
            <td className="border-b px-3 py-2 align-top">{"Reduces unwanted high-frequency output"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Analogue amplifier"}</td>
            <td className="border-b px-3 py-2 align-top">{"Produces sufficient excitation voltage"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"RF coupling network"}</td>
            <td className="border-b px-3 py-2 align-top">{"Superimposes excitation on the trapping RF"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"RF voltage monitoring"}</td>
            <td className="border-b px-3 py-2 align-top">{"Maintains consistent trapping conditions"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Oscilloscope"}</td>
            <td className="border-b px-3 py-2 align-top">{"Measures amplitude, distortion and timing"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Ion detector"}</td>
            <td className="border-b px-3 py-2 align-top">{"Measures retained and ejected ion populations"}</td>
          </tr>
          </tbody></table></div>
      </Section>
      <Section title="MS experiment cycle">
        <p>{"We’ve covered the maths and physics of how SWIFT works. What does it look like in practice for a single reaction monitoring experiment? SRM requires selection of a parent ion, fragmentation and selection of a specific product ion. The timings below are a hypothetical ion-trap sequence, not a measured instrument specification."}</p>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Ion accumulation (20 ms)</li>
          <li>Collisional cooling (5 ms)</li>
          <li>SWIFT precursor isolation (20 ms)</li>
          <li>Post-isolation cooling (5 ms)</li>
          <li>Resonant CID excitation (10 ms)</li>
          <li>Product-ion scan and detection (40 ms)</li>
        </ol>
        <p>{"Giving a total of 100 ms for the entire experiment or 10 SRM /s"}</p>
        <p>{"This also depends on other factors like your mass range of interest as a large mass range will take longer to scan through, but a high speed triple quadrupole can do up to 1000 MRM experiments per second. There are systems like the Sciex QTrap 6500+ in which the final quadrupole is converted into a linear ion trap allowing for MS"}<sup>{"3"}</sup>{" and speed of 500 MRM/s. But overall 600 MRM/s with a scan speed of 10 – 30,000 Da/sec seem to be an industry baseline."}</p>
        <p className="border-l-2 border-primary pl-4 text-sm text-muted-foreground">{"Author review: the commercial MRM rates and scan speeds in the preceding paragraph are retained from my draft but have not been verified here. They depend on instrument, operating mode, dwell time and mass range; please add manufacturer references rather than treating them as an industry-wide baseline."}</p>
        <p>{"Other things I will look at are combining different orthogonal techniques with MS like IMS and cooling using different gases."}</p>
      </Section>
      <Section title="Limitations of the ideal SWIFT waveform">
        <div className="max-w-full overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><caption className="sr-only">{"SWIFT limitations"}</caption>
          <thead><tr>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Problem"}</th>
            <th scope="col" className="border-b px-3 py-2 align-top bg-secondary font-medium">{"Consequence"}</th>
          </tr></thead>
          <tbody><tr>
            <td className="border-b px-3 py-2 align-top">{"Finite waveform duration"}</td>
            <td className="border-b px-3 py-2 align-top">{"Spectral leakage and imperfect frequency selectivity"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Collisional damping"}</td>
            <td className="border-b px-3 py-2 align-top">{"Broader resonant response and reduced ion displacement"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Space charge"}</td>
            <td className="border-b px-3 py-2 align-top">{"Shifts and broadening of ion secular frequencies"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Higher-order electric fields"}</td>
            <td className="border-b px-3 py-2 align-top">{"Nonlinear and amplitude-dependent ion motion"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"RF voltage instability"}</td>
            <td className="border-b px-3 py-2 align-top">{"Movement of the protected frequency region relative to the target ion"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Amplifier clipping"}</td>
            <td className="border-b px-3 py-2 align-top">{"Generation of unintended frequency components"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"DAC quantisation"}</td>
            <td className="border-b px-3 py-2 align-top">{"Additional noise and distortion"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Frequency-dependent amplification"}</td>
            <td className="border-b px-3 py-2 align-top">{"Unequal excitation across the mass range"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Initial ion position and velocity"}</td>
            <td className="border-b px-3 py-2 align-top">{"Different responses among ions of identical m/z"}</td>
          </tr>
          <tr>
            <td className="border-b px-3 py-2 align-top">{"Waveform start and end discontinuities"}</td>
            <td className="border-b px-3 py-2 align-top">{"Unwanted spectral energy inside the notch"}</td>
          </tr>
          </tbody></table></div>
      </Section>
      <Section title="Scientific corrections and author review">
        <ul className="list-disc space-y-2 pl-5">
          <li>{"Corrected the imaginary-unit definition, complex conjugate notation, quadrant handling for the argument, exponential derivatives and the typo 2.72828 → 2.71828."}</li>
          <li>{"Restored superscripts, fractions and missing equation images as readable mathematics. Corrected the square-wave series to odd harmonics and the triangle-series index sign."}</li>
          <li>{"Corrected the 300 kHz Nyquist example to a sampling rate greater than 600 kHz; distinguished frequency-bin spacing from sampling rate and practical spectral resolution."}</li>
          <li>{"Corrected the Fourier-transform description, delta-function interpretation, FFT operation comparison and the angular-frequency versus Hz convention for secular motion."}</li>
          <li>{"Recalculated the m/z 180 mass and q substitution with the squared RF angular frequency. The low-q and numerical secular frequencies agree with the draft after rounding."}</li>
          <li>{"For author review: provide sources and explicit geometry/voltage conventions for pseudopotential depth, the supplied ion-capacity equation, illustrative trap capacities and commercial MRM performance claims. These are marked in the text rather than replaced with invented specifications."}</li>
          <li>{"The 80 µs duration is a separate example; the implementation uses 20 ms. The 700 Hz notch, hardware chain and 100 ms sequence remain explicitly hypothetical, not guarantees of experimental isolation."}</li>
        </ul>
      </Section>
    </div>
  );
}
