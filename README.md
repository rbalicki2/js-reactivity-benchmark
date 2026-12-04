# JS Reactivity Benchmark

This suite measures how JavaScript signals libraries create, read and update dependency graphs. It includes 20 workloads from the S.js, Kairo, CellX and Reactively benchmarks, plus 37 workloads for subscriptions, batching, dynamic dependencies and shared computed values.

## Libraries

The adapter suite runs Alien Signals, Angular Signals, Compostate, MobX, Pico, Pota, Preact Signals Core, r3, Reactively, S.js, SolidJS, Svelte, Tansu, Vue and x-reactivity. The Node and browser runners use the same [adapter registry](packages/core/src/frameworksList.ts).

## Results

The [Pico benchmark results](results/published/README.md) collect the adapter ranks, Isograph application results, direct API comparisons and r3 eligibility checks.

A separate benchmark writes to 256 distinct sources per response and measures the time until one subscriber has read the complete response. It includes all 15 adapters and direct API results for Alien Signals, Pico, Preact Signals Core and r3. [Response batch results](results/published/response-batches/README.md)

The published run used Node 24.12.0 on an Apple M5 Pro. The environment records the exact library versions, including [the Pico source measured in this run](https://github.com/isographlabs/isograph/tree/088e3e0b184f3b6642c418cd9f8e1c902a8a2fd8/libs/pico-js/src).

The published adapter run measured 57 workloads against 15 libraries. The bars show median milliseconds across five fresh Node processes per library. Each workload has its own linear scale. Shorter bars mean faster execution. The full results include every workload, the reason for each missing time and the Node and package versions used in the run. [Adapter results](results/published/adapters.md) · [Exclusions](results/published/exclusions.csv) · [Environment](results/published/environment.json)

<!-- adapter:start -->

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="15">Create signals</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="29" height="14"></td><td>0.695</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="128" height="14"></td><td>3.12</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="274" height="14"></td><td>6.66</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="283" height="14"></td><td>6.87</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>8.75</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="74" height="14"></td><td>1.81</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="128" height="14"></td><td>3.11</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="27" height="14"></td><td>0.647</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="32" height="14"></td><td>0.78</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="33" height="14"></td><td>0.805</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="86" height="14"></td><td>2.09</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="115" height="14"></td><td>2.79</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="27" height="14"></td><td>0.653</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="49" height="14"></td><td>1.18</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="316" height="14"></td><td>7.69</td></tr>
<tr><td rowspan="15">Diamond graph</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="89" height="14"></td><td>64.7</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="158" height="14"></td><td>115</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="162" height="14"></td><td>118</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="353" height="14"></td><td>257</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>262</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="82" height="14"></td><td>59.8</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="169" height="14"></td><td>123</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="94" height="14"></td><td>68.5</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="144" height="14"></td><td>105</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="105" height="14"></td><td>76.6</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="115" height="14"></td><td>83.7</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="181" height="14"></td><td>132</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="206" height="14"></td><td>150</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="122" height="14"></td><td>89.1</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="301" height="14"></td><td>219</td></tr>
<tr><td rowspan="15">Reverse 100 inputs</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="38" height="14"></td><td>0.0353</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="59" height="14"></td><td>0.0557</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="204" height="14"></td><td>0.192</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="66" height="14"></td><td>0.062</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="85" height="14"></td><td>0.0794</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="28" height="14"></td><td>0.0261</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="39" height="14"></td><td>0.0363</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="21" height="14"></td><td>0.0198</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.338</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="30" height="14"></td><td>0.028</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="19" height="14"></td><td>0.0179</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="38" height="14"></td><td>0.0361</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="96" height="14"></td><td>0.0899</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="28" height="14"></td><td>0.0266</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="151" height="14"></td><td>0.142</td></tr>
<tr><td rowspan="15">Batch 100 writes</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="15" height="14"></td><td>0.0157</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="58" height="14"></td><td>0.0595</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="33" height="14"></td><td>0.0336</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="100" height="14"></td><td>0.103</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="48" height="14"></td><td>0.0496</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="12" height="14"></td><td>0.0119</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="37" height="14"></td><td>0.0382</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="20" height="14"></td><td>0.0206</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.37</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="20" height="14"></td><td>0.0205</td></tr>
<tr><td>s-js</td><td></td><td>unsupported</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="47" height="14"></td><td>0.0483</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="83" height="14"></td><td>0.0853</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="155" height="14"></td><td>0.159</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="44" height="14"></td><td>0.0449</td></tr>
<tr><td rowspan="15">Shared field, 100 readers</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="34" height="14"></td><td>0.0869</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="67" height="14"></td><td>0.173</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="85" height="14"></td><td>0.218</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="18" height="14"></td><td>0.0473</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="185" height="14"></td><td>0.476</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="6" height="14"></td><td>0.0152</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="38" height="14"></td><td>0.0976</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="30" height="14"></td><td>0.0766</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.925</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="44" height="14"></td><td>0.113</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="98" height="14"></td><td>0.252</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="46" height="14"></td><td>0.119</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="58" height="14"></td><td>0.15</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="90" height="14"></td><td>0.231</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="26" height="14"></td><td>0.0672</td></tr>
</table>

<details><summary>Show 18 more original workloads</summary>

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="15">createComputations</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="27" height="14"></td><td>26.9</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="259" height="14"></td><td>254</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="310" height="14"></td><td>304</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="195" height="14"></td><td>191</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>353</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="40" height="14"></td><td>39.6</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="138" height="14"></td><td>135</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="49" height="14"></td><td>48.3</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="13" height="14"></td><td>13</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="20" height="14"></td><td>19.2</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="66" height="14"></td><td>64.3</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="107" height="14"></td><td>105</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="79" height="14"></td><td>77.9</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="84" height="14"></td><td>82.7</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="157" height="14"></td><td>154</td></tr>
<tr><td rowspan="15">updateSignals</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="71" height="14"></td><td>244</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="237" height="14"></td><td>809</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="111" height="14"></td><td>380</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="233" height="14"></td><td>795</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>1.23e+03</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="51" height="14"></td><td>174</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="138" height="14"></td><td>473</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="60" height="14"></td><td>204</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="46" height="14"></td><td>156</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="71" height="14"></td><td>244</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="95" height="14"></td><td>326</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="136" height="14"></td><td>465</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="150" height="14"></td><td>511</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="88" height="14"></td><td>302</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="263" height="14"></td><td>900</td></tr>
<tr><td rowspan="15">avoidablePropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="103" height="14"></td><td>77.6</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="178" height="14"></td><td>134</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="194" height="14"></td><td>146</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="186" height="14"></td><td>140</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>271</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="103" height="14"></td><td>77.6</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="181" height="14"></td><td>136</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="110" height="14"></td><td>82.6</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="181" height="14"></td><td>136</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="134" height="14"></td><td>101</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="177" height="14"></td><td>133</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="183" height="14"></td><td>138</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="268" height="14"></td><td>202</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="161" height="14"></td><td>121</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="251" height="14"></td><td>189</td></tr>
<tr><td rowspan="15">broadPropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="51" height="14"></td><td>67.9</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="148" height="14"></td><td>197</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="128" height="14"></td><td>170</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="337" height="14"></td><td>449</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>479</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="45" height="14"></td><td>59.7</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="152" height="14"></td><td>202</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="54" height="14"></td><td>71.2</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="44" height="14"></td><td>59.1</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="66" height="14"></td><td>88.3</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="73" height="14"></td><td>96.7</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="139" height="14"></td><td>185</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="107" height="14"></td><td>143</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="80" height="14"></td><td>106</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="249" height="14"></td><td>331</td></tr>
<tr><td rowspan="15">deepPropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="64" height="14"></td><td>30.6</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="141" height="14"></td><td>67.6</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="147" height="14"></td><td>70.5</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>173</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="352" height="14"></td><td>169</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="51" height="14"></td><td>24.6</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="160" height="14"></td><td>77</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="59" height="14"></td><td>28.3</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="52" height="14"></td><td>25</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="78" height="14"></td><td>37.4</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="77" height="14"></td><td>36.9</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="153" height="14"></td><td>73.5</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="125" height="14"></td><td>59.9</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="89" height="14"></td><td>43</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="216" height="14"></td><td>104</td></tr>
<tr><td rowspan="15">mux</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="100" height="14"></td><td>60.1</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="238" height="14"></td><td>143</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="200" height="14"></td><td>120</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="208" height="14"></td><td>125</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>216</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="100" height="14"></td><td>59.7</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="192" height="14"></td><td>115</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="107" height="14"></td><td>64.1</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="80" height="14"></td><td>47.7</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="130" height="14"></td><td>77.9</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="182" height="14"></td><td>109</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="207" height="14"></td><td>124</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="164" height="14"></td><td>98.2</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="187" height="14"></td><td>112</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="185" height="14"></td><td>111</td></tr>
<tr><td rowspan="15">repeatedObservers</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="110" height="14"></td><td>11</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="221" height="14"></td><td>22</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="183" height="14"></td><td>18.2</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>35.9</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="234" height="14"></td><td>23.3</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="101" height="14"></td><td>10.1</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="266" height="14"></td><td>26.5</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="99" height="14"></td><td>9.83</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="178" height="14"></td><td>17.8</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="166" height="14"></td><td>16.6</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="209" height="14"></td><td>20.8</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="320" height="14"></td><td>31.9</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="261" height="14"></td><td>26</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="124" height="14"></td><td>12.4</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="354" height="14"></td><td>35.3</td></tr>
<tr><td rowspan="15">triangle</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="73" height="14"></td><td>20.8</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="136" height="14"></td><td>38.8</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="143" height="14"></td><td>41</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>103</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="300" height="14"></td><td>85.9</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="66" height="14"></td><td>18.9</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="134" height="14"></td><td>38.3</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="78" height="14"></td><td>22.4</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="96" height="14"></td><td>27.6</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="86" height="14"></td><td>24.6</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="97" height="14"></td><td>27.7</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="178" height="14"></td><td>50.8</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="165" height="14"></td><td>47.1</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="106" height="14"></td><td>30.4</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="242" height="14"></td><td>69.3</td></tr>
<tr><td rowspan="15">unstable</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="72" height="14"></td><td>10.5</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="270" height="14"></td><td>39.4</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="206" height="14"></td><td>30.1</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="344" height="14"></td><td>50.3</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="284" height="14"></td><td>41.5</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="66" height="14"></td><td>9.71</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="211" height="14"></td><td>30.9</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="81" height="14"></td><td>11.9</td></tr>
<tr><td>r3</td><td></td><td>failed check</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="208" height="14"></td><td>30.4</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="192" height="14"></td><td>28</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="273" height="14"></td><td>39.9</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="213" height="14"></td><td>31.1</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="125" height="14"></td><td>18.2</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="360" height="14"></td><td>52.6</td></tr>
<tr><td rowspan="15">molBench</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="163" height="14"></td><td>12.4</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="169" height="14"></td><td>12.9</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="167" height="14"></td><td>12.7</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="247" height="14"></td><td>18.8</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="176" height="14"></td><td>13.4</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="163" height="14"></td><td>12.4</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="200" height="14"></td><td>15.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="164" height="14"></td><td>12.5</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="133" height="14"></td><td>10.1</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="166" height="14"></td><td>12.6</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="261" height="14"></td><td>19.9</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="200" height="14"></td><td>15.2</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="171" height="14"></td><td>13</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="360" height="14"></td><td>27.4</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="204" height="14"></td><td>15.5</td></tr>
<tr><td rowspan="15">cellx1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="49" height="14"></td><td>3.74</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="260" height="14"></td><td>19.9</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="172" height="14"></td><td>13.2</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="213" height="14"></td><td>16.3</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>27.6</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="49" height="14"></td><td>3.77</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="205" height="14"></td><td>15.7</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="114" height="14"></td><td>8.77</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="22" height="14"></td><td>1.72</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="79" height="14"></td><td>6.06</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="78" height="14"></td><td>5.95</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="236" height="14"></td><td>18.1</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="76" height="14"></td><td>5.84</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="223" height="14"></td><td>17.1</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="176" height="14"></td><td>13.5</td></tr>
<tr><td rowspan="15">cellx2500</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="44" height="14"></td><td>11</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="360" height="14"></td><td>89.8</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="197" height="14"></td><td>49.1</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="184" height="14"></td><td>45.8</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="345" height="14"></td><td>86.1</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="52" height="14"></td><td>12.9</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="226" height="14"></td><td>56.4</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="79" height="14"></td><td>19.6</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="17" height="14"></td><td>4.26</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="70" height="14"></td><td>17.5</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="75" height="14"></td><td>18.6</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="239" height="14"></td><td>59.7</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="61" height="14"></td><td>15.1</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="252" height="14"></td><td>62.8</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="112" height="14"></td><td>27.9</td></tr>
<tr><td rowspan="15">2-10x5 - lazy80%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="60" height="14"></td><td>147</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="113" height="14"></td><td>275</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="132" height="14"></td><td>322</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>877</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="285" height="14"></td><td>695</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="48" height="14"></td><td>117</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="121" height="14"></td><td>294</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="60" height="14"></td><td>147</td></tr>
<tr><td>r3</td><td></td><td>failed check</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="64" height="14"></td><td>157</td></tr>
<tr><td>s-js</td><td></td><td>failed check</td></tr>
<tr><td>SolidJS</td><td></td><td>failed check</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="136" height="14"></td><td>331</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="86" height="14"></td><td>209</td></tr>
<tr><td>x-reactivity</td><td></td><td>failed check</td></tr>
<tr><td rowspan="15">6-10x10 - dyn25% - lazy80%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="52" height="14"></td><td>104</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="81" height="14"></td><td>161</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="101" height="14"></td><td>200</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>714</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="204" height="14"></td><td>404</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="37" height="14"></td><td>73.2</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="90" height="14"></td><td>178</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="54" height="14"></td><td>107</td></tr>
<tr><td>r3</td><td></td><td>failed check</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="51" height="14"></td><td>101</td></tr>
<tr><td>s-js</td><td></td><td>failed check</td></tr>
<tr><td>SolidJS</td><td></td><td>failed check</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="73" height="14"></td><td>145</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="78" height="14"></td><td>154</td></tr>
<tr><td>x-reactivity</td><td></td><td>failed check</td></tr>
<tr><td rowspan="15">4-1000x12 - dyn5%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="73" height="14"></td><td>225</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="138" height="14"></td><td>425</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="158" height="14"></td><td>486</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>1.11e+03</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="254" height="14"></td><td>782</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="59" height="14"></td><td>182</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="122" height="14"></td><td>375</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="96" height="14"></td><td>297</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="78" height="14"></td><td>242</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="63" height="14"></td><td>193</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="81" height="14"></td><td>250</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="149" height="14"></td><td>459</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="120" height="14"></td><td>371</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="115" height="14"></td><td>356</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="155" height="14"></td><td>477</td></tr>
<tr><td rowspan="15">25-1000x5</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="57" height="14"></td><td>302</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="76" height="14"></td><td>404</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="120" height="14"></td><td>636</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>1.91e+03</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="168" height="14"></td><td>890</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="43" height="14"></td><td>226</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="82" height="14"></td><td>435</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="70" height="14"></td><td>374</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="46" height="14"></td><td>245</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="43" height="14"></td><td>226</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="86" height="14"></td><td>456</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="111" height="14"></td><td>591</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="81" height="14"></td><td>428</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="96" height="14"></td><td>509</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="112" height="14"></td><td>595</td></tr>
<tr><td rowspan="15">3-5x500</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="49" height="14"></td><td>74.3</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="97" height="14"></td><td>147</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="97" height="14"></td><td>147</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>546</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="188" height="14"></td><td>285</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="47" height="14"></td><td>71.3</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="89" height="14"></td><td>135</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="69" height="14"></td><td>104</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="37" height="14"></td><td>55.5</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="56" height="14"></td><td>84.2</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="72" height="14"></td><td>109</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="115" height="14"></td><td>174</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="94" height="14"></td><td>143</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="81" height="14"></td><td>123</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="124" height="14"></td><td>188</td></tr>
<tr><td rowspan="15">6-100x15 - dyn50%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="59" height="14"></td><td>134</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="93" height="14"></td><td>211</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="107" height="14"></td><td>242</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>815</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="190" height="14"></td><td>430</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="51" height="14"></td><td>116</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="97" height="14"></td><td>220</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="69" height="14"></td><td>156</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="59" height="14"></td><td>133</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="55" height="14"></td><td>124</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="84" height="14"></td><td>190</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="120" height="14"></td><td>271</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="78" height="14"></td><td>176</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="84" height="14"></td><td>191</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="126" height="14"></td><td>285</td></tr>
</table>

</details>

<details><summary>Show 34 more additional workloads</summary>

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="15">moveBetweenEffects</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.0639</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="4" height="14"></td><td>0.126</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.14</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="6" height="14"></td><td>0.19</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="14" height="14"></td><td>0.475</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="2" height="14"></td><td>0.0608</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="3" height="14"></td><td>0.113</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.0683</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>12.4</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="4" height="14"></td><td>0.121</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="2" height="14"></td><td>0.0707</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="3" height="14"></td><td>0.11</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="9" height="14"></td><td>0.326</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>0.102</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="11" height="14"></td><td>0.366</td></tr>
<tr><td rowspan="15">replaceEffect dispose first</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="40" height="14"></td><td>0.0319</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="26" height="14"></td><td>0.021</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="199" height="14"></td><td>0.158</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="109" height="14"></td><td>0.0862</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="300" height="14"></td><td>0.238</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="20" height="14"></td><td>0.0161</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="77" height="14"></td><td>0.0612</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="43" height="14"></td><td>0.0339</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="52" height="14"></td><td>0.0411</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="89" height="14"></td><td>0.0705</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="360" height="14"></td><td>0.286</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="50" height="14"></td><td>0.0401</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="215" height="14"></td><td>0.171</td></tr>
<tr><td rowspan="15">replaceEffect create first</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="30" height="14"></td><td>0.0221</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="31" height="14"></td><td>0.0225</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="220" height="14"></td><td>0.161</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="128" height="14"></td><td>0.0933</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="218" height="14"></td><td>0.159</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="20" height="14"></td><td>0.0146</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="88" height="14"></td><td>0.0646</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="42" height="14"></td><td>0.0305</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="53" height="14"></td><td>0.0389</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="84" height="14"></td><td>0.0614</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="360" height="14"></td><td>0.263</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="48" height="14"></td><td>0.0353</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="183" height="14"></td><td>0.134</td></tr>
<tr><td rowspan="15">hideAndShow</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.087</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>0.154</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="3" height="14"></td><td>0.195</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="3" height="14"></td><td>0.192</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="8" height="14"></td><td>0.521</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="2" height="14"></td><td>0.102</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="2" height="14"></td><td>0.148</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.0846</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>23.4</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="2" height="14"></td><td>0.155</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>0.0908</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>0.137</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="8" height="14"></td><td>0.514</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.129</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="8" height="14"></td><td>0.533</td></tr>
<tr><td rowspan="15">effectChurn write after dispose 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.114</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.111</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="8" height="14"></td><td>0.728</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>34.2</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="6" height="14"></td><td>0.591</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0767</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="3" height="14"></td><td>0.296</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.143</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="2" height="14"></td><td>0.188</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="3" height="14"></td><td>0.276</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="3" height="14"></td><td>0.264</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.156</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="4" height="14"></td><td>0.34</td></tr>
<tr><td rowspan="15">effectChurn write before dispose 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.151</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>0.157</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="10" height="14"></td><td>0.88</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>31.1</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="10" height="14"></td><td>0.896</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0802</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="4" height="14"></td><td>0.379</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.199</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="3" height="14"></td><td>0.252</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="4" height="14"></td><td>0.378</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="4" height="14"></td><td>0.364</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>0.219</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="6" height="14"></td><td>0.541</td></tr>
<tr><td rowspan="15">effectChurn write after dispose 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>1.11</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>1.1</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="360" height="14"></td><td>192</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="37" height="14"></td><td>19.7</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="20" height="14"></td><td>10.5</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.74</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="7" height="14"></td><td>3.86</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="3" height="14"></td><td>1.44</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="4" height="14"></td><td>1.95</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="6" height="14"></td><td>3.29</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="18" height="14"></td><td>9.34</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>1.65</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>3.91</td></tr>
<tr><td rowspan="15">effectChurn write before dispose 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="3" height="14"></td><td>1.6</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="4" height="14"></td><td>1.89</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="360" height="14"></td><td>194</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="38" height="14"></td><td>20.5</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="24" height="14"></td><td>12.7</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.783</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="10" height="14"></td><td>5.39</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="4" height="14"></td><td>2</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="5" height="14"></td><td>2.71</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="8" height="14"></td><td>4.52</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="19" height="14"></td><td>10.3</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="5" height="14"></td><td>2.54</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="13" height="14"></td><td>7.1</td></tr>
<tr><td rowspan="15">writesAfterChurn 0</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.00404</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.0109</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.0179</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="1" height="14"></td><td>0.0167</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>0.0343</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.00719</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="1" height="14"></td><td>0.00518</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.00505</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>11.3</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="1" height="14"></td><td>0.0231</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>0.0439</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>0.0569</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="5" height="14"></td><td>0.147</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.00874</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="6" height="14"></td><td>0.183</td></tr>
<tr><td rowspan="15">writesAfterChurn 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.0069</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="3" height="14"></td><td>0.0148</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="5" height="14"></td><td>0.0248</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>1.8</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="7" height="14"></td><td>0.0344</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="2" height="14"></td><td>0.00781</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="12" height="14"></td><td>0.0597</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.00556</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="10" height="14"></td><td>0.0518</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="13" height="14"></td><td>0.0642</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="30" height="14"></td><td>0.152</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.0108</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="25" height="14"></td><td>0.124</td></tr>
<tr><td rowspan="15">writesAfterChurn 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.0069</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.0147</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.0255</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>304</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>0.0343</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.00773</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="1" height="14"></td><td>0.0621</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.00556</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>0.0518</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="1" height="14"></td><td>0.0643</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="1" height="14"></td><td>0.152</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.0108</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="1" height="14"></td><td>0.126</td></tr>
<tr><td rowspan="15">unobservedComputed 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.0945</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>0.117</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.209</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="9" height="14"></td><td>0.507</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="10" height="14"></td><td>0.575</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0661</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="5" height="14"></td><td>0.307</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.0886</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>21.4</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="2" height="14"></td><td>0.141</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="3" height="14"></td><td>0.188</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="5" height="14"></td><td>0.316</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="8" height="14"></td><td>0.491</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.121</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="12" height="14"></td><td>0.705</td></tr>
<tr><td rowspan="15">unobservedComputed 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="8" height="14"></td><td>0.00549</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>0.00126</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.00242</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>0.237</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="8" height="14"></td><td>0.00559</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.000719</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="123" height="14"></td><td>0.0807</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.000946</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="339" height="14"></td><td>0.223</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="5" height="14"></td><td>0.00356</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="82" height="14"></td><td>0.0541</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="128" height="14"></td><td>0.084</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="8" height="14"></td><td>0.00504</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.00121</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="231" height="14"></td><td>0.152</td></tr>
<tr><td rowspan="15">unobservedComputed 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="13" height="14"></td><td>0.246</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.000255</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.000506</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>6.6</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>0.00114</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.000141</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="95" height="14"></td><td>1.75</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.000189</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="37" height="14"></td><td>0.677</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="2" height="14"></td><td>0.0441</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="65" height="14"></td><td>1.19</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="97" height="14"></td><td>1.77</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="1" height="14"></td><td>0.001</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.00024</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="165" height="14"></td><td>3.03</td></tr>
<tr><td rowspan="15">reorder 2</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="3" height="14"></td><td>0.079</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="4" height="14"></td><td>0.125</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="7" height="14"></td><td>0.207</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="9" height="14"></td><td>0.245</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="14" height="14"></td><td>0.393</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.073</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="6" height="14"></td><td>0.172</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="3" height="14"></td><td>0.0707</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>10</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="5" height="14"></td><td>0.135</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="3" height="14"></td><td>0.0971</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="6" height="14"></td><td>0.163</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="13" height="14"></td><td>0.348</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>0.0964</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="13" height="14"></td><td>0.363</td></tr>
<tr><td rowspan="15">reorder 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.951</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="3" height="14"></td><td>1.82</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="360" height="14"></td><td>193</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="4" height="14"></td><td>1.88</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="3" height="14"></td><td>1.6</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.781</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="2" height="14"></td><td>0.872</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.679</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="334" height="14"></td><td>179</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="1" height="14"></td><td>0.63</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>0.51</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>0.906</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="53" height="14"></td><td>28.3</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.998</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="330" height="14"></td><td>177</td></tr>
<tr><td rowspan="15">writesThenRead 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.0254</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.0607</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.0856</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="4" height="14"></td><td>0.44</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>0.121</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0196</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="2" height="14"></td><td>0.212</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.0185</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>40.8</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="1" height="14"></td><td>0.0867</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>0.159</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>0.236</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="5" height="14"></td><td>0.582</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.037</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>0.76</td></tr>
<tr><td rowspan="15">repeatedBatchWrites 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="66" height="14"></td><td>0.309</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="106" height="14"></td><td>0.493</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="65" height="14"></td><td>0.303</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="229" height="14"></td><td>1.07</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="74" height="14"></td><td>0.347</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="35" height="14"></td><td>0.165</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="63" height="14"></td><td>0.296</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="33" height="14"></td><td>0.155</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="49" height="14"></td><td>0.227</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="44" height="14"></td><td>0.206</td></tr>
<tr><td>s-js</td><td></td><td>unsupported</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="101" height="14"></td><td>0.471</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="165" height="14"></td><td>0.77</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="360" height="14"></td><td>1.68</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="94" height="14"></td><td>0.441</td></tr>
<tr><td rowspan="15">writesThenRead 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.344</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.512</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.886</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="3" height="14"></td><td>4.46</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>1.33</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.148</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="2" height="14"></td><td>2.28</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.194</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>500</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="1" height="14"></td><td>0.937</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>1.79</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>2.45</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="4" height="14"></td><td>5.88</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.388</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="5" height="14"></td><td>7.63</td></tr>
<tr><td rowspan="15">projectedField rare 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="6" height="14"></td><td>0.0143</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="7" height="14"></td><td>0.0164</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="8" height="14"></td><td>0.0196</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="8" height="14"></td><td>0.0184</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="11" height="14"></td><td>0.0266</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="6" height="14"></td><td>0.0135</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="8" height="14"></td><td>0.0188</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="6" height="14"></td><td>0.0135</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.866</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="7" height="14"></td><td>0.0162</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="7" height="14"></td><td>0.0177</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="8" height="14"></td><td>0.0186</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="15" height="14"></td><td>0.0351</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="7" height="14"></td><td>0.0166</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="11" height="14"></td><td>0.0273</td></tr>
<tr><td rowspan="15">projectedField rare 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="8" height="14"></td><td>0.0203</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="11" height="14"></td><td>0.0281</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="16" height="14"></td><td>0.0402</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="9" height="14"></td><td>0.0212</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="28" height="14"></td><td>0.0695</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="6" height="14"></td><td>0.0138</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="11" height="14"></td><td>0.0261</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="7" height="14"></td><td>0.0182</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.88</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="10" height="14"></td><td>0.0243</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="15" height="14"></td><td>0.037</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="11" height="14"></td><td>0.0277</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="19" height="14"></td><td>0.046</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="14" height="14"></td><td>0.0349</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="13" height="14"></td><td>0.0318</td></tr>
<tr><td rowspan="15">projectedField rare 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="64" height="14"></td><td>0.836</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="201" height="14"></td><td>2.63</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="166" height="14"></td><td>2.17</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="24" height="14"></td><td>0.313</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>4.71</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.0331</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="73" height="14"></td><td>0.958</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="65" height="14"></td><td>0.849</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="90" height="14"></td><td>1.18</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="84" height="14"></td><td>1.1</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="196" height="14"></td><td>2.56</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="91" height="14"></td><td>1.19</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="101" height="14"></td><td>1.32</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="217" height="14"></td><td>2.84</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="34" height="14"></td><td>0.45</td></tr>
<tr><td rowspan="15">projectedField always 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="4" height="14"></td><td>0.01</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="5" height="14"></td><td>0.0114</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="7" height="14"></td><td>0.0166</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="8" height="14"></td><td>0.0199</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="11" height="14"></td><td>0.0282</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00878</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="6" height="14"></td><td>0.0162</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="4" height="14"></td><td>0.00929</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.904</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="5" height="14"></td><td>0.0122</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="5" height="14"></td><td>0.0122</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="6" height="14"></td><td>0.0163</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="12" height="14"></td><td>0.0305</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="4" height="14"></td><td>0.0112</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="12" height="14"></td><td>0.0311</td></tr>
<tr><td rowspan="15">projectedField always 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="11" height="14"></td><td>0.0244</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="11" height="14"></td><td>0.0256</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="25" height="14"></td><td>0.0561</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="29" height="14"></td><td>0.0663</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="58" height="14"></td><td>0.132</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="5" height="14"></td><td>0.0117</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="20" height="14"></td><td>0.0465</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="10" height="14"></td><td>0.0238</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.821</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="13" height="14"></td><td>0.0295</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="13" height="14"></td><td>0.0303</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="21" height="14"></td><td>0.0489</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="27" height="14"></td><td>0.0609</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="13" height="14"></td><td>0.03</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="43" height="14"></td><td>0.0979</td></tr>
<tr><td rowspan="15">projectedField always 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="57" height="14"></td><td>0.18</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="63" height="14"></td><td>0.201</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="135" height="14"></td><td>0.429</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="177" height="14"></td><td>0.56</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="347" height="14"></td><td>1.1</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="12" height="14"></td><td>0.0394</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="112" height="14"></td><td>0.354</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="64" height="14"></td><td>0.203</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.14</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="66" height="14"></td><td>0.208</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="76" height="14"></td><td>0.241</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="124" height="14"></td><td>0.392</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="109" height="14"></td><td>0.345</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="76" height="14"></td><td>0.242</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="252" height="14"></td><td>0.798</td></tr>
<tr><td rowspan="15">projectedField always 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="67" height="14"></td><td>2.07</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="99" height="14"></td><td>3.05</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="138" height="14"></td><td>4.24</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="196" height="14"></td><td>6.03</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>11.1</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="11" height="14"></td><td>0.35</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="117" height="14"></td><td>3.62</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="72" height="14"></td><td>2.23</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="83" height="14"></td><td>2.56</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="70" height="14"></td><td>2.15</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="83" height="14"></td><td>2.55</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="137" height="14"></td><td>4.21</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="108" height="14"></td><td>3.32</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="89" height="14"></td><td>2.73</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="271" height="14"></td><td>8.36</td></tr>
<tr><td rowspan="15">projectedField rare + local 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="3" height="14"></td><td>0.00871</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="5" height="14"></td><td>0.0126</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="5" height="14"></td><td>0.0141</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="5" height="14"></td><td>0.0141</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="8" height="14"></td><td>0.022</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00922</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="5" height="14"></td><td>0.0138</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="3" height="14"></td><td>0.00857</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.963</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="4" height="14"></td><td>0.0111</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="4" height="14"></td><td>0.0112</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="5" height="14"></td><td>0.0132</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="10" height="14"></td><td>0.0277</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="4" height="14"></td><td>0.0116</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="9" height="14"></td><td>0.0229</td></tr>
<tr><td rowspan="15">projectedField rare + local 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="4" height="14"></td><td>0.013</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="8" height="14"></td><td>0.0242</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="9" height="14"></td><td>0.0282</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="6" height="14"></td><td>0.0192</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="15" height="14"></td><td>0.0456</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00984</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="6" height="14"></td><td>0.0183</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="4" height="14"></td><td>0.0118</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.09</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="5" height="14"></td><td>0.0166</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="9" height="14"></td><td>0.0278</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="6" height="14"></td><td>0.0194</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="12" height="14"></td><td>0.0365</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="9" height="14"></td><td>0.0261</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="8" height="14"></td><td>0.0256</td></tr>
<tr><td rowspan="15">projectedField rare + local 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="15" height="14"></td><td>0.0525</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="48" height="14"></td><td>0.166</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="44" height="14"></td><td>0.153</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="14" height="14"></td><td>0.0487</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="81" height="14"></td><td>0.281</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="4" height="14"></td><td>0.0142</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="18" height="14"></td><td>0.0622</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="11" height="14"></td><td>0.0399</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.25</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="21" height="14"></td><td>0.0723</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="52" height="14"></td><td>0.18</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="21" height="14"></td><td>0.0726</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="34" height="14"></td><td>0.117</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="52" height="14"></td><td>0.179</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="14" height="14"></td><td>0.0496</td></tr>
<tr><td rowspan="15">projectedField rare + local 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="68" height="14"></td><td>0.499</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="287" height="14"></td><td>2.12</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="208" height="14"></td><td>1.54</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="50" height="14"></td><td>0.366</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>2.66</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="10" height="14"></td><td>0.0717</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="83" height="14"></td><td>0.61</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="63" height="14"></td><td>0.463</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="177" height="14"></td><td>1.31</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="97" height="14"></td><td>0.718</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="246" height="14"></td><td>1.82</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="96" height="14"></td><td>0.706</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="148" height="14"></td><td>1.09</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="292" height="14"></td><td>2.16</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="38" height="14"></td><td>0.28</td></tr>
<tr><td rowspan="15">projectedField stable + local 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="3" height="14"></td><td>0.00946</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="4" height="14"></td><td>0.0126</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.0144</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="4" height="14"></td><td>0.0146</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="6" height="14"></td><td>0.0215</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00934</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="4" height="14"></td><td>0.014</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.00864</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.27</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="3" height="14"></td><td>0.0113</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="4" height="14"></td><td>0.0127</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="4" height="14"></td><td>0.014</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="8" height="14"></td><td>0.0275</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>0.0116</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>0.0235</td></tr>
<tr><td rowspan="15">projectedField stable + local 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="4" height="14"></td><td>0.0127</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="7" height="14"></td><td>0.0235</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="8" height="14"></td><td>0.0272</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="5" height="14"></td><td>0.0164</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="12" height="14"></td><td>0.0433</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00941</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="5" height="14"></td><td>0.0175</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="3" height="14"></td><td>0.0114</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.29</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="5" height="14"></td><td>0.0162</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="8" height="14"></td><td>0.0282</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="5" height="14"></td><td>0.0185</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="10" height="14"></td><td>0.0364</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="7" height="14"></td><td>0.0264</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>0.0247</td></tr>
<tr><td rowspan="15">projectedField stable + local 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="14" height="14"></td><td>0.0484</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="44" height="14"></td><td>0.156</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="41" height="14"></td><td>0.147</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="5" height="14"></td><td>0.0171</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="74" height="14"></td><td>0.262</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00973</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="14" height="14"></td><td>0.0491</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="14" height="14"></td><td>0.0487</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.28</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="19" height="14"></td><td>0.0691</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="52" height="14"></td><td>0.184</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="17" height="14"></td><td>0.0617</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="32" height="14"></td><td>0.114</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="52" height="14"></td><td>0.184</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>0.0249</td></tr>
<tr><td rowspan="15">projectedField stable + local 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="66" height="14"></td><td>0.447</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="303" height="14"></td><td>2.06</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="213" height="14"></td><td>1.45</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="3" height="14"></td><td>0.0187</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>2.45</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.00982</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="67" height="14"></td><td>0.457</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="58" height="14"></td><td>0.395</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="185" height="14"></td><td>1.26</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="99" height="14"></td><td>0.673</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="270" height="14"></td><td>1.84</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="90" height="14"></td><td>0.61</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="148" height="14"></td><td>1.01</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="301" height="14"></td><td>2.05</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="4" height="14"></td><td>0.0257</td></tr>
</table>

</details>

<!-- adapter:end -->

The published native run measured Alien Signals, Pico and Preact Signals Core on the same 57 workloads. It uses each library’s public API directly inside the timed code. Its six process blocks cover every ordering of the three libraries. The native charts show median times. The pairwise report includes intervals for all three library pairs. Adapter and native timings appear in separate reports because adapter calls can change the cost of a read or write. [Native results](results/published/native.md) · [Pairwise comparisons](results/published/native-pairs.csv) · [Native API choices](scripts/native/README.md)

<!-- native:start -->

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="3">Create signals</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.356</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="114" height="14"></td><td>0.113</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="174" height="14"></td><td>0.172</td></tr>
<tr><td rowspan="3">Diamond graph</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="338" height="14"></td><td>63.5</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="283" height="14"></td><td>53.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>67.7</td></tr>
<tr><td rowspan="3">Reverse 100 inputs</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0286</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="291" height="14"></td><td>0.0231</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="240" height="14"></td><td>0.0191</td></tr>
<tr><td rowspan="3">Batch 100 writes</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="266" height="14"></td><td>0.013</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="175" height="14"></td><td>0.00856</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0176</td></tr>
<tr><td rowspan="3">Shared field, 100 readers</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0821</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="64" height="14"></td><td>0.0145</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="249" height="14"></td><td>0.0568</td></tr>
</table>

<details><summary>Show 18 more original workloads</summary>

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="3">createComputations</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="221" height="14"></td><td>21.5</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="209" height="14"></td><td>20.4</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>35.1</td></tr>
<tr><td rowspan="3">updateSignals</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>227</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="217" height="14"></td><td>137</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="306" height="14"></td><td>193</td></tr>
<tr><td rowspan="3">avoidablePropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="357" height="14"></td><td>73.9</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="350" height="14"></td><td>72.4</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>74.5</td></tr>
<tr><td rowspan="3">broadPropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="340" height="14"></td><td>64.3</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="275" height="14"></td><td>51.9</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>68</td></tr>
<tr><td rowspan="3">deepPropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>25.6</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="297" height="14"></td><td>21.1</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="356" height="14"></td><td>25.3</td></tr>
<tr><td rowspan="3">mux</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="332" height="14"></td><td>55</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="297" height="14"></td><td>49.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>59.6</td></tr>
<tr><td rowspan="3">repeatedObservers</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>10.2</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="324" height="14"></td><td>9.17</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="312" height="14"></td><td>8.83</td></tr>
<tr><td rowspan="3">triangle</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="317" height="14"></td><td>17.7</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="270" height="14"></td><td>15.1</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>20.1</td></tr>
<tr><td rowspan="3">unstable</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="312" height="14"></td><td>10.4</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="219" height="14"></td><td>7.29</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>12</td></tr>
<tr><td rowspan="3">molBench</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>12.4</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="354" height="14"></td><td>12.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="354" height="14"></td><td>12.2</td></tr>
<tr><td rowspan="3">cellx1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="172" height="14"></td><td>3.12</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="102" height="14"></td><td>1.86</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>6.54</td></tr>
<tr><td rowspan="3">cellx2500</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="211" height="14"></td><td>8.07</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="114" height="14"></td><td>4.38</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>13.8</td></tr>
<tr><td rowspan="3">2-10x5 - lazy80%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="348" height="14"></td><td>115</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="241" height="14"></td><td>79.7</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>119</td></tr>
<tr><td rowspan="3">6-10x10 - dyn25% - lazy80%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="336" height="14"></td><td>79.1</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="215" height="14"></td><td>50.7</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>84.7</td></tr>
<tr><td rowspan="3">4-1000x12 - dyn5%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="285" height="14"></td><td>174</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="187" height="14"></td><td>114</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>220</td></tr>
<tr><td rowspan="3">25-1000x5</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="305" height="14"></td><td>244</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="169" height="14"></td><td>135</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>288</td></tr>
<tr><td rowspan="3">3-5x500</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="305" height="14"></td><td>56.1</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="228" height="14"></td><td>42</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>66.3</td></tr>
<tr><td rowspan="3">6-100x15 - dyn50%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="327" height="14"></td><td>108</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="247" height="14"></td><td>81.5</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>119</td></tr>
</table>

</details>

<details><summary>Show 34 more additional workloads</summary>

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="3">moveBetweenEffects</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="317" height="14"></td><td>0.0645</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="245" height="14"></td><td>0.0498</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0732</td></tr>
<tr><td rowspan="3">replaceEffect dispose first</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="297" height="14"></td><td>0.0285</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="104" height="14"></td><td>0.01</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0346</td></tr>
<tr><td rowspan="3">replaceEffect create first</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="232" height="14"></td><td>0.02</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="98" height="14"></td><td>0.00848</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0311</td></tr>
<tr><td rowspan="3">hideAndShow</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="354" height="14"></td><td>0.0824</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="250" height="14"></td><td>0.0583</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0838</td></tr>
<tr><td rowspan="3">effectChurn write after dispose 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="236" height="14"></td><td>0.0924</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="152" height="14"></td><td>0.0595</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.141</td></tr>
<tr><td rowspan="3">effectChurn write before dispose 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="235" height="14"></td><td>0.131</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="115" height="14"></td><td>0.0642</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.201</td></tr>
<tr><td rowspan="3">effectChurn write after dispose 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="244" height="14"></td><td>0.936</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="146" height="14"></td><td>0.559</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>1.38</td></tr>
<tr><td rowspan="3">effectChurn write before dispose 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="246" height="14"></td><td>1.31</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="114" height="14"></td><td>0.609</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>1.92</td></tr>
<tr><td rowspan="3">writesAfterChurn 0</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="286" height="14"></td><td>0.00367</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="348" height="14"></td><td>0.00447</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.00462</td></tr>
<tr><td rowspan="3">writesAfterChurn 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00623</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="288" height="14"></td><td>0.00498</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="280" height="14"></td><td>0.00485</td></tr>
<tr><td rowspan="3">writesAfterChurn 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00628</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="288" height="14"></td><td>0.00502</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="278" height="14"></td><td>0.00485</td></tr>
<tr><td rowspan="3">unobservedComputed 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="347" height="14"></td><td>0.0798</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="229" height="14"></td><td>0.0525</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0827</td></tr>
<tr><td rowspan="3">unobservedComputed 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00529</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="39" height="14"></td><td>0.000567</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="62" height="14"></td><td>0.000907</td></tr>
<tr><td rowspan="3">unobservedComputed 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.254</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.000112</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.000182</td></tr>
<tr><td rowspan="3">reorder 2</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0649</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="331" height="14"></td><td>0.0597</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="352" height="14"></td><td>0.0634</td></tr>
<tr><td rowspan="3">reorder 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.642</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="358" height="14"></td><td>0.638</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="304" height="14"></td><td>0.543</td></tr>
<tr><td rowspan="3">writesThenRead 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0193</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="164" height="14"></td><td>0.00881</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="300" height="14"></td><td>0.0161</td></tr>
<tr><td rowspan="3">repeatedBatchWrites 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="269" height="14"></td><td>0.125</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="187" height="14"></td><td>0.0869</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.167</td></tr>
<tr><td rowspan="3">writesThenRead 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.195</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="183" height="14"></td><td>0.099</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="303" height="14"></td><td>0.164</td></tr>
<tr><td rowspan="3">projectedField rare 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0139</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="332" height="14"></td><td>0.0128</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="339" height="14"></td><td>0.0131</td></tr>
<tr><td rowspan="3">projectedField rare 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0196</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="242" height="14"></td><td>0.0132</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="329" height="14"></td><td>0.0179</td></tr>
<tr><td rowspan="3">projectedField rare 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="346" height="14"></td><td>0.772</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="13" height="14"></td><td>0.029</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.804</td></tr>
<tr><td rowspan="3">projectedField always 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00952</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="304" height="14"></td><td>0.00803</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="349" height="14"></td><td>0.00922</td></tr>
<tr><td rowspan="3">projectedField always 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="320" height="14"></td><td>0.0215</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="158" height="14"></td><td>0.0106</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0242</td></tr>
<tr><td rowspan="3">projectedField always 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="306" height="14"></td><td>0.157</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="70" height="14"></td><td>0.0362</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.185</td></tr>
<tr><td rowspan="3">projectedField always 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="318" height="14"></td><td>1.82</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="55" height="14"></td><td>0.314</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>2.06</td></tr>
<tr><td rowspan="3">projectedField rare + local 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="357" height="14"></td><td>0.00847</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="360" height="14"></td><td>0.00855</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="354" height="14"></td><td>0.00841</td></tr>
<tr><td rowspan="3">projectedField rare + local 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0125</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="265" height="14"></td><td>0.00919</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="331" height="14"></td><td>0.0115</td></tr>
<tr><td rowspan="3">projectedField rare + local 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0496</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="90" height="14"></td><td>0.0124</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="229" height="14"></td><td>0.0315</td></tr>
<tr><td rowspan="3">projectedField rare + local 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.472</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="42" height="14"></td><td>0.0557</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="346" height="14"></td><td>0.453</td></tr>
<tr><td rowspan="3">projectedField stable + local 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00921</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="332" height="14"></td><td>0.0085</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="327" height="14"></td><td>0.00837</td></tr>
<tr><td rowspan="3">projectedField stable + local 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0121</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="260" height="14"></td><td>0.00874</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="303" height="14"></td><td>0.0102</td></tr>
<tr><td rowspan="3">projectedField stable + local 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0462</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="68" height="14"></td><td>0.00874</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="290" height="14"></td><td>0.0372</td></tr>
<tr><td rowspan="3">projectedField stable + local 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.427</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="7" height="14"></td><td>0.00874</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="315" height="14"></td><td>0.374</td></tr>
</table>

</details>

<!-- native:end -->

## Run the benchmarks

Install the pinned dependencies with Node 24 and pnpm 10.29.3.

```sh
pnpm install --frozen-lockfile
pnpm bench
```

`pnpm bench` runs the adapter suite once in Node. To run only the 37 additional workloads, use `pnpm bench --graph-operations`. `pnpm dev` starts the browser runner, which can graph its own measurements.

To reproduce both published tables, run the following command on an idle machine. It runs each library in a fresh process, checks the results and writes raw process records, machine-readable CSVs and Markdown tables. The report uses Python 3.9 or later.

```sh
pnpm bench:report --output results/local
```

## Workloads

The original suite measures signal creation, computed creation and updates, propagation through fixed graph shapes, and reads from graphs of configurable width, depth and dependency churn. The six configurable graphs specify how many nodes change their dependencies and how many leaves the workload reads. A timing enters the report only if both its output sum and its number of computations match the fixture. Eager libraries can produce the expected sum while doing more work on unread leaves. The exclusions CSV identifies those cases. [Graph configurations](packages/core/src/config.ts)

The additional workloads cover these operations.

- `moveBetweenEffects` switches which of two effects reads a computed. `hideAndShow` temporarily removes its only reader, then reads it again.
- `replaceEffect` replaces the listener on a computed, varying whether the old listener is removed before or after its replacement subscribes.
- `effectChurn` attaches 100 or 10,000 listeners and writes before or after detaching them. `writesAfterChurn` times only the subsequent writes, after 0, 100 or 10,000 listeners have detached.
- `unobservedComputed` reads 1, 100 or 10,000 computeds once, keeps their handles reachable and measures writes while one other computed still has a listener.
- `reorder` reverses the order in which a computed reads the same 2, 100 or 10,000 dependencies.
- `repeatedBatchWrites` writes 100 or 10,000 distinct values to one observed source inside a batch. `writesThenRead` performs the same number of independent writes and reads the computed once afterward.
- `projectedField` tracks one field of a 50-field record with 1, 10, 100 or 1,000 readers. The selected field changes on every write or every twentieth write. Two variants alternate record updates with writes to an individual reader’s local state.

Each additional workload checks observable results before timing. A separate fixture counts computations and listener calls. The timed run checks the final value, takes the fastest of five samples lasting at least 20 ms, and scales the elapsed time to the workload’s fixed operation count. An unsupported operation or a failed correctness assertion produces a report entry with the reason. [Workload implementations](packages/core/src/benches/graphOperations.ts)

## Add a library

Implement the reactive adapter interface and register the adapter in the framework list. The Node and web runners both use that list. Optional operations include individual disposal and synchronous value subscriptions. Libraries with native implementations also have a direct-API report. [Adapter interface](packages/core/src/util/reactiveFramework.ts) · [Framework list](packages/core/src/frameworksList.ts) · [Direct API runner](scripts/native/README.md)
