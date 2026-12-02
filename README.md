# JS Reactivity Benchmark

This suite measures how JavaScript signals libraries create, read and update dependency graphs. It includes 20 workloads from the S.js, Kairo, CellX and Reactively benchmarks, plus 37 workloads for subscriptions, batching, dynamic dependencies and shared computed values.

## Libraries

The adapter suite runs Alien Signals, Angular Signals, Compostate, MobX, Pico, Pota, Preact Signals Core, r3, Reactively, S.js, SolidJS, Svelte, Tansu, Vue and x-reactivity. The Node and browser runners use the same [adapter registry](packages/core/src/frameworksList.ts).

## Results

The published run used Node 24.12.0 on an Apple M5 Pro. The environment records the exact library versions, including [the Pico source measured in this run](vendor/pico-js/README.md).

The adapter runner executes all 57 workloads against 15 libraries. The bars show median milliseconds across five fresh Node processes per library. Each workload has its own linear scale. Shorter bars mean faster execution. The full results include every workload, the reason for each missing time and the Node and package versions used in the run. [Adapter results](results/published/adapters.md) · [Exclusions](results/published/exclusions.csv) · [Environment](results/published/environment.json)

<!-- adapter:start -->

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="15">Create signals</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="29" height="14"></td><td>0.697</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="140" height="14"></td><td>3.32</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="274" height="14"></td><td>6.51</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="333" height="14"></td><td>7.91</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>8.55</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="65" height="14"></td><td>1.54</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="120" height="14"></td><td>2.86</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="28" height="14"></td><td>0.655</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="33" height="14"></td><td>0.777</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="34" height="14"></td><td>0.8</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="79" height="14"></td><td>1.87</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="117" height="14"></td><td>2.78</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="28" height="14"></td><td>0.661</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="51" height="14"></td><td>1.21</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="303" height="14"></td><td>7.19</td></tr>
<tr><td rowspan="15">Diamond graph</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="86" height="14"></td><td>63.5</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="155" height="14"></td><td>115</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="156" height="14"></td><td>116</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="352" height="14"></td><td>261</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>267</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="80" height="14"></td><td>59.3</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="170" height="14"></td><td>126</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="91" height="14"></td><td>67.6</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="143" height="14"></td><td>106</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="107" height="14"></td><td>79.1</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="114" height="14"></td><td>84.2</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="182" height="14"></td><td>135</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="204" height="14"></td><td>151</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="119" height="14"></td><td>88.6</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="299" height="14"></td><td>222</td></tr>
<tr><td rowspan="15">Reverse 100 inputs</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="38" height="14"></td><td>0.0303</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="69" height="14"></td><td>0.055</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="236" height="14"></td><td>0.188</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="78" height="14"></td><td>0.0619</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="99" height="14"></td><td>0.0788</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="31" height="14"></td><td>0.0249</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="46" height="14"></td><td>0.0367</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="24" height="14"></td><td>0.0195</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.287</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="35" height="14"></td><td>0.0282</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="22" height="14"></td><td>0.0175</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="45" height="14"></td><td>0.0358</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="114" height="14"></td><td>0.0905</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="33" height="14"></td><td>0.0262</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="174" height="14"></td><td>0.139</td></tr>
<tr><td rowspan="15">Batch 100 writes</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="13" height="14"></td><td>0.0154</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="51" height="14"></td><td>0.0591</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="25" height="14"></td><td>0.0288</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="89" height="14"></td><td>0.103</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="42" height="14"></td><td>0.0485</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="10" height="14"></td><td>0.012</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="33" height="14"></td><td>0.0382</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="18" height="14"></td><td>0.0206</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.415</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="18" height="14"></td><td>0.0205</td></tr>
<tr><td>s-js</td><td></td><td>unsupported</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="42" height="14"></td><td>0.0483</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="73" height="14"></td><td>0.0847</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="142" height="14"></td><td>0.164</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="39" height="14"></td><td>0.0453</td></tr>
<tr><td rowspan="15">Shared field, 100 readers</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="26" height="14"></td><td>0.0881</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="51" height="14"></td><td>0.172</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="65" height="14"></td><td>0.22</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="14" height="14"></td><td>0.0461</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="140" height="14"></td><td>0.475</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="5" height="14"></td><td>0.0156</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="29" height="14"></td><td>0.0974</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="22" height="14"></td><td>0.0761</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.22</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="33" height="14"></td><td>0.112</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="73" height="14"></td><td>0.247</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="34" height="14"></td><td>0.116</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="42" height="14"></td><td>0.144</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="71" height="14"></td><td>0.24</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="20" height="14"></td><td>0.0674</td></tr>
</table>

<details><summary>Show 18 more original workloads</summary>

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="15">createComputations</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="28" height="14"></td><td>26.6</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="258" height="14"></td><td>246</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="312" height="14"></td><td>297</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="197" height="14"></td><td>188</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>343</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="41" height="14"></td><td>39.2</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="141" height="14"></td><td>134</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="48" height="14"></td><td>45.6</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="13" height="14"></td><td>12.8</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="19" height="14"></td><td>18.4</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="67" height="14"></td><td>64.2</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="119" height="14"></td><td>113</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="82" height="14"></td><td>78.6</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="85" height="14"></td><td>80.8</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="170" height="14"></td><td>162</td></tr>
<tr><td rowspan="15">updateSignals</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="72" height="14"></td><td>245</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="244" height="14"></td><td>835</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="117" height="14"></td><td>399</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="235" height="14"></td><td>804</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>1.23e+03</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="51" height="14"></td><td>174</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="138" height="14"></td><td>473</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="60" height="14"></td><td>204</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="45" height="14"></td><td>154</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="72" height="14"></td><td>246</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="95" height="14"></td><td>325</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="137" height="14"></td><td>467</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="151" height="14"></td><td>516</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="89" height="14"></td><td>304</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="265" height="14"></td><td>906</td></tr>
<tr><td rowspan="15">avoidablePropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="102" height="14"></td><td>76.2</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="178" height="14"></td><td>133</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="191" height="14"></td><td>143</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="190" height="14"></td><td>142</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>269</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="105" height="14"></td><td>78.1</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="186" height="14"></td><td>139</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="109" height="14"></td><td>81.4</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="187" height="14"></td><td>140</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="135" height="14"></td><td>101</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="177" height="14"></td><td>132</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="187" height="14"></td><td>140</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="274" height="14"></td><td>205</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="157" height="14"></td><td>117</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="253" height="14"></td><td>189</td></tr>
<tr><td rowspan="15">broadPropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="50" height="14"></td><td>67.7</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="148" height="14"></td><td>198</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="124" height="14"></td><td>167</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="344" height="14"></td><td>461</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>483</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="44" height="14"></td><td>58.4</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="149" height="14"></td><td>200</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="53" height="14"></td><td>71.6</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="43" height="14"></td><td>57.6</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="66" height="14"></td><td>88.1</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="72" height="14"></td><td>96.5</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="142" height="14"></td><td>190</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="108" height="14"></td><td>145</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="80" height="14"></td><td>108</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="248" height="14"></td><td>333</td></tr>
<tr><td rowspan="15">deepPropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="61" height="14"></td><td>29.9</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="135" height="14"></td><td>66.2</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="147" height="14"></td><td>71.8</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>176</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="346" height="14"></td><td>169</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="48" height="14"></td><td>23.3</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="156" height="14"></td><td>76.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="60" height="14"></td><td>29.2</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="50" height="14"></td><td>24.6</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="77" height="14"></td><td>37.6</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="78" height="14"></td><td>38</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="154" height="14"></td><td>75.5</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="123" height="14"></td><td>60</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="94" height="14"></td><td>46.2</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="213" height="14"></td><td>104</td></tr>
<tr><td rowspan="15">mux</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="101" height="14"></td><td>60</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="236" height="14"></td><td>140</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="193" height="14"></td><td>115</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="219" height="14"></td><td>130</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>214</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="100" height="14"></td><td>59.2</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="193" height="14"></td><td>115</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="110" height="14"></td><td>65.3</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="80" height="14"></td><td>47.6</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="131" height="14"></td><td>77.9</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="188" height="14"></td><td>112</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="212" height="14"></td><td>126</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="167" height="14"></td><td>99.4</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="199" height="14"></td><td>118</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="188" height="14"></td><td>112</td></tr>
<tr><td rowspan="15">repeatedObservers</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="111" height="14"></td><td>11</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="228" height="14"></td><td>22.5</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="186" height="14"></td><td>18.4</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>35.6</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="235" height="14"></td><td>23.2</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="101" height="14"></td><td>10</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="274" height="14"></td><td>27.1</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="99" height="14"></td><td>9.8</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="200" height="14"></td><td>19.8</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="168" height="14"></td><td>16.6</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="209" height="14"></td><td>20.7</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="325" height="14"></td><td>32.1</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="263" height="14"></td><td>26</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="125" height="14"></td><td>12.4</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="360" height="14"></td><td>35.6</td></tr>
<tr><td rowspan="15">triangle</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="73" height="14"></td><td>20.6</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="135" height="14"></td><td>38.3</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="143" height="14"></td><td>40.5</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>102</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="301" height="14"></td><td>85.4</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="66" height="14"></td><td>18.7</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="136" height="14"></td><td>38.4</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="79" height="14"></td><td>22.3</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="94" height="14"></td><td>26.6</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="88" height="14"></td><td>24.9</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="100" height="14"></td><td>28.3</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="183" height="14"></td><td>51.8</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="166" height="14"></td><td>46.9</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="106" height="14"></td><td>30.1</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="246" height="14"></td><td>69.7</td></tr>
<tr><td rowspan="15">unstable</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="71" height="14"></td><td>10.4</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="270" height="14"></td><td>39.7</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="219" height="14"></td><td>32.2</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="344" height="14"></td><td>50.6</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="274" height="14"></td><td>40.2</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="65" height="14"></td><td>9.53</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="210" height="14"></td><td>30.8</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="80" height="14"></td><td>11.8</td></tr>
<tr><td>r3</td><td></td><td>failed check</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="206" height="14"></td><td>30.3</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="189" height="14"></td><td>27.7</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="274" height="14"></td><td>40.3</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="213" height="14"></td><td>31.3</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="122" height="14"></td><td>17.9</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="360" height="14"></td><td>52.9</td></tr>
<tr><td rowspan="15">molBench</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="163" height="14"></td><td>12.3</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="169" height="14"></td><td>12.8</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="168" height="14"></td><td>12.7</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="248" height="14"></td><td>18.7</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="176" height="14"></td><td>13.3</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="164" height="14"></td><td>12.4</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="201" height="14"></td><td>15.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="165" height="14"></td><td>12.5</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="132" height="14"></td><td>10</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="167" height="14"></td><td>12.6</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="266" height="14"></td><td>20.1</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="202" height="14"></td><td>15.3</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="172" height="14"></td><td>13</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="360" height="14"></td><td>27.2</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="206" height="14"></td><td>15.6</td></tr>
<tr><td rowspan="15">cellx1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="53" height="14"></td><td>3.69</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="284" height="14"></td><td>19.9</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="191" height="14"></td><td>13.4</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="226" height="14"></td><td>15.8</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>25.2</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="53" height="14"></td><td>3.69</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="223" height="14"></td><td>15.6</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="114" height="14"></td><td>7.95</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="24" height="14"></td><td>1.69</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="87" height="14"></td><td>6.09</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="85" height="14"></td><td>5.94</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="233" height="14"></td><td>16.3</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="83" height="14"></td><td>5.83</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="243" height="14"></td><td>17</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="194" height="14"></td><td>13.6</td></tr>
<tr><td rowspan="15">cellx2500</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="43" height="14"></td><td>10.6</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="360" height="14"></td><td>87.8</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="189" height="14"></td><td>46</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="180" height="14"></td><td>44</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="319" height="14"></td><td>77.8</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="49" height="14"></td><td>12</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="206" height="14"></td><td>50.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="60" height="14"></td><td>14.7</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="17" height="14"></td><td>4.13</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="69" height="14"></td><td>16.8</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="67" height="14"></td><td>16.4</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="218" height="14"></td><td>53.2</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="61" height="14"></td><td>14.9</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="207" height="14"></td><td>50.6</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="113" height="14"></td><td>27.6</td></tr>
<tr><td rowspan="15">2-10x5 - lazy80%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="61" height="14"></td><td>147</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="116" height="14"></td><td>278</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="132" height="14"></td><td>317</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>864</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="281" height="14"></td><td>674</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="48" height="14"></td><td>115</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="122" height="14"></td><td>294</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="62" height="14"></td><td>148</td></tr>
<tr><td>r3</td><td></td><td>failed check</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="65" height="14"></td><td>155</td></tr>
<tr><td>s-js</td><td></td><td>failed check</td></tr>
<tr><td>SolidJS</td><td></td><td>failed check</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="138" height="14"></td><td>332</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="89" height="14"></td><td>214</td></tr>
<tr><td>x-reactivity</td><td></td><td>failed check</td></tr>
<tr><td rowspan="15">6-10x10 - dyn25% - lazy80%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="53" height="14"></td><td>104</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="84" height="14"></td><td>163</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="104" height="14"></td><td>203</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>701</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="202" height="14"></td><td>394</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="38" height="14"></td><td>73.7</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="95" height="14"></td><td>185</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="55" height="14"></td><td>108</td></tr>
<tr><td>r3</td><td></td><td>failed check</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="51" height="14"></td><td>99.3</td></tr>
<tr><td>s-js</td><td></td><td>failed check</td></tr>
<tr><td>SolidJS</td><td></td><td>failed check</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="74" height="14"></td><td>145</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="77" height="14"></td><td>150</td></tr>
<tr><td>x-reactivity</td><td></td><td>failed check</td></tr>
<tr><td rowspan="15">4-1000x12 - dyn5%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="74" height="14"></td><td>225</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="136" height="14"></td><td>416</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="159" height="14"></td><td>487</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>1.1e+03</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="253" height="14"></td><td>773</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="59" height="14"></td><td>179</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="122" height="14"></td><td>372</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="98" height="14"></td><td>299</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="79" height="14"></td><td>240</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="63" height="14"></td><td>191</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="84" height="14"></td><td>256</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="155" height="14"></td><td>475</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="123" height="14"></td><td>376</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="124" height="14"></td><td>379</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="155" height="14"></td><td>474</td></tr>
<tr><td rowspan="15">25-1000x5</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="58" height="14"></td><td>300</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="78" height="14"></td><td>403</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="123" height="14"></td><td>637</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>1.86e+03</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="184" height="14"></td><td>953</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="43" height="14"></td><td>220</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="84" height="14"></td><td>433</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="72" height="14"></td><td>373</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="46" height="14"></td><td>239</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="44" height="14"></td><td>229</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="89" height="14"></td><td>458</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="116" height="14"></td><td>598</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="82" height="14"></td><td>423</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="98" height="14"></td><td>504</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="115" height="14"></td><td>592</td></tr>
<tr><td rowspan="15">3-5x500</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="49" height="14"></td><td>71</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="98" height="14"></td><td>143</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="98" height="14"></td><td>144</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>527</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="195" height="14"></td><td>285</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="48" height="14"></td><td>69.7</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="92" height="14"></td><td>135</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="67" height="14"></td><td>97.8</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="37" height="14"></td><td>54.7</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="59" height="14"></td><td>85.8</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="76" height="14"></td><td>111</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="117" height="14"></td><td>171</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="98" height="14"></td><td>143</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="83" height="14"></td><td>121</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="130" height="14"></td><td>191</td></tr>
<tr><td rowspan="15">6-100x15 - dyn50%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="62" height="14"></td><td>137</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="95" height="14"></td><td>211</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="109" height="14"></td><td>241</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>799</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="197" height="14"></td><td>437</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="53" height="14"></td><td>117</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="99" height="14"></td><td>219</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="71" height="14"></td><td>157</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="58" height="14"></td><td>129</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="56" height="14"></td><td>124</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="87" height="14"></td><td>192</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="122" height="14"></td><td>270</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="80" height="14"></td><td>177</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="86" height="14"></td><td>191</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="128" height="14"></td><td>283</td></tr>
</table>

</details>

<details><summary>Show 34 more additional workloads</summary>

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="15">moveBetweenEffects</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.064</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="3" height="14"></td><td>0.123</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.139</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="5" height="14"></td><td>0.196</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="12" height="14"></td><td>0.422</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="2" height="14"></td><td>0.0612</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="3" height="14"></td><td>0.117</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.0656</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>13.2</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="3" height="14"></td><td>0.122</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="2" height="14"></td><td>0.0729</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="3" height="14"></td><td>0.109</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="9" height="14"></td><td>0.327</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>0.1</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="10" height="14"></td><td>0.36</td></tr>
<tr><td rowspan="15">replaceEffect dispose first</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="42" height="14"></td><td>0.0322</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="27" height="14"></td><td>0.0206</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="214" height="14"></td><td>0.165</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="111" height="14"></td><td>0.0859</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="303" height="14"></td><td>0.234</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="21" height="14"></td><td>0.0162</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="80" height="14"></td><td>0.0617</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="47" height="14"></td><td>0.0363</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="52" height="14"></td><td>0.04</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="85" height="14"></td><td>0.0654</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="360" height="14"></td><td>0.278</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="54" height="14"></td><td>0.042</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="224" height="14"></td><td>0.173</td></tr>
<tr><td rowspan="15">replaceEffect create first</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="31" height="14"></td><td>0.0223</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="31" height="14"></td><td>0.0221</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="221" height="14"></td><td>0.157</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="133" height="14"></td><td>0.0947</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="222" height="14"></td><td>0.158</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="21" height="14"></td><td>0.0146</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="91" height="14"></td><td>0.0644</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="45" height="14"></td><td>0.0319</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="55" height="14"></td><td>0.0389</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="87" height="14"></td><td>0.0619</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="360" height="14"></td><td>0.256</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="53" height="14"></td><td>0.038</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="183" height="14"></td><td>0.13</td></tr>
<tr><td rowspan="15">hideAndShow</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.0854</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>0.146</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="3" height="14"></td><td>0.213</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="3" height="14"></td><td>0.194</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="8" height="14"></td><td>0.518</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0957</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="2" height="14"></td><td>0.151</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.0835</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>23.2</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="2" height="14"></td><td>0.156</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>0.0927</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>0.137</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="8" height="14"></td><td>0.516</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.129</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="8" height="14"></td><td>0.531</td></tr>
<tr><td rowspan="15">effectChurn write after dispose 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.114</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.109</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="8" height="14"></td><td>0.732</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>33.3</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="6" height="14"></td><td>0.584</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0771</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="3" height="14"></td><td>0.291</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.143</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="2" height="14"></td><td>0.189</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="3" height="14"></td><td>0.275</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="3" height="14"></td><td>0.262</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.154</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="4" height="14"></td><td>0.339</td></tr>
<tr><td rowspan="15">effectChurn write before dispose 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.149</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>0.155</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="10" height="14"></td><td>0.885</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>31.6</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="10" height="14"></td><td>0.905</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0795</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="4" height="14"></td><td>0.38</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.196</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="3" height="14"></td><td>0.254</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="4" height="14"></td><td>0.375</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="4" height="14"></td><td>0.361</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.218</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="6" height="14"></td><td>0.537</td></tr>
<tr><td rowspan="15">effectChurn write after dispose 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>1.09</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>1.09</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="360" height="14"></td><td>199</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="35" height="14"></td><td>19.3</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="18" height="14"></td><td>9.84</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.731</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="7" height="14"></td><td>3.72</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="3" height="14"></td><td>1.43</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="4" height="14"></td><td>1.96</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="6" height="14"></td><td>3.12</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="17" height="14"></td><td>9.32</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>1.6</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>3.78</td></tr>
<tr><td rowspan="15">effectChurn write before dispose 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="3" height="14"></td><td>1.58</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="3" height="14"></td><td>1.88</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="360" height="14"></td><td>195</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="36" height="14"></td><td>19.7</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="22" height="14"></td><td>11.7</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.779</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="10" height="14"></td><td>5.34</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="4" height="14"></td><td>1.98</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="5" height="14"></td><td>2.75</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="8" height="14"></td><td>4.27</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="19" height="14"></td><td>10.3</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="5" height="14"></td><td>2.6</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="13" height="14"></td><td>7.01</td></tr>
<tr><td rowspan="15">writesAfterChurn 0</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.004</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.0109</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.0176</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="1" height="14"></td><td>0.0166</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>0.035</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.00719</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="1" height="14"></td><td>0.00524</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.005</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>9.35</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="1" height="14"></td><td>0.0231</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="2" height="14"></td><td>0.0453</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>0.0594</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="6" height="14"></td><td>0.149</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.00867</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>0.182</td></tr>
<tr><td rowspan="15">writesAfterChurn 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.00692</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="3" height="14"></td><td>0.0147</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="5" height="14"></td><td>0.0244</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>1.79</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="7" height="14"></td><td>0.0339</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="2" height="14"></td><td>0.00777</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="12" height="14"></td><td>0.0598</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.00552</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="11" height="14"></td><td>0.0531</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="14" height="14"></td><td>0.0683</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="31" height="14"></td><td>0.152</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.0105</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="26" height="14"></td><td>0.127</td></tr>
<tr><td rowspan="15">writesAfterChurn 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.007</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.0146</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.0242</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>294</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>0.0343</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.00778</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="1" height="14"></td><td>0.0623</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.0055</td></tr>
<tr><td>r3</td><td></td><td>unsupported</td></tr>
<tr><td>Reactively</td><td></td><td>unsupported</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>0.0537</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="1" height="14"></td><td>0.0682</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="1" height="14"></td><td>0.151</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.0105</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="1" height="14"></td><td>0.124</td></tr>
<tr><td rowspan="15">unobservedComputed 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.0955</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>0.113</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.213</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="8" height="14"></td><td>0.494</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="9" height="14"></td><td>0.567</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0651</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="5" height="14"></td><td>0.308</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.0862</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>21.5</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="2" height="14"></td><td>0.143</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="3" height="14"></td><td>0.193</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="5" height="14"></td><td>0.318</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="8" height="14"></td><td>0.498</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.121</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="12" height="14"></td><td>0.695</td></tr>
<tr><td rowspan="15">unobservedComputed 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="8" height="14"></td><td>0.00537</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="2" height="14"></td><td>0.00128</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.00243</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>0.232</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="9" height="14"></td><td>0.00563</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.000703</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="133" height="14"></td><td>0.0858</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.000945</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="334" height="14"></td><td>0.215</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="6" height="14"></td><td>0.00357</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="83" height="14"></td><td>0.0532</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="136" height="14"></td><td>0.0879</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="8" height="14"></td><td>0.00501</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.00123</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="236" height="14"></td><td>0.152</td></tr>
<tr><td rowspan="15">unobservedComputed 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="13" height="14"></td><td>0.246</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.000255</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.000493</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="360" height="14"></td><td>6.72</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>0.00114</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.00014</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="95" height="14"></td><td>1.78</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.000189</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="35" height="14"></td><td>0.662</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="2" height="14"></td><td>0.0443</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="62" height="14"></td><td>1.15</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="101" height="14"></td><td>1.88</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="1" height="14"></td><td>0.001</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.000247</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="163" height="14"></td><td>3.04</td></tr>
<tr><td rowspan="15">reorder 2</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.0752</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="4" height="14"></td><td>0.123</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="7" height="14"></td><td>0.209</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="8" height="14"></td><td>0.243</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="12" height="14"></td><td>0.379</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="2" height="14"></td><td>0.0726</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="5" height="14"></td><td>0.171</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.0705</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>11.5</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="4" height="14"></td><td>0.134</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="3" height="14"></td><td>0.096</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="5" height="14"></td><td>0.164</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="11" height="14"></td><td>0.349</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>0.096</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="12" height="14"></td><td>0.371</td></tr>
<tr><td rowspan="15">reorder 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="2" height="14"></td><td>0.861</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="3" height="14"></td><td>1.73</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="360" height="14"></td><td>193</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="3" height="14"></td><td>1.87</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="3" height="14"></td><td>1.6</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.775</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="2" height="14"></td><td>0.871</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.67</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="332" height="14"></td><td>178</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="1" height="14"></td><td>0.632</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>0.506</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>0.895</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="53" height="14"></td><td>28.3</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="2" height="14"></td><td>0.958</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="325" height="14"></td><td>174</td></tr>
<tr><td rowspan="15">writesThenRead 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.0244</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.0608</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.0844</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="4" height="14"></td><td>0.441</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>0.119</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.0195</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="2" height="14"></td><td>0.21</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.0184</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>36.9</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="1" height="14"></td><td>0.0865</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="2" height="14"></td><td>0.161</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>0.236</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="6" height="14"></td><td>0.582</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.0367</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="8" height="14"></td><td>0.784</td></tr>
<tr><td rowspan="15">repeatedBatchWrites 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="63" height="14"></td><td>0.307</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="105" height="14"></td><td>0.509</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="63" height="14"></td><td>0.308</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="218" height="14"></td><td>1.06</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="70" height="14"></td><td>0.34</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="34" height="14"></td><td>0.163</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="61" height="14"></td><td>0.295</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="32" height="14"></td><td>0.155</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="46" height="14"></td><td>0.223</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="42" height="14"></td><td>0.206</td></tr>
<tr><td>s-js</td><td></td><td>unsupported</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="97" height="14"></td><td>0.47</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="158" height="14"></td><td>0.767</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="360" height="14"></td><td>1.75</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="90" height="14"></td><td>0.436</td></tr>
<tr><td rowspan="15">writesThenRead 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="1" height="14"></td><td>0.345</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="1" height="14"></td><td>0.509</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="1" height="14"></td><td>0.843</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="3" height="14"></td><td>4.52</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="1" height="14"></td><td>1.31</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.147</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="1" height="14"></td><td>2.31</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.193</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>563</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="1" height="14"></td><td>0.938</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="1" height="14"></td><td>1.79</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="2" height="14"></td><td>2.44</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="4" height="14"></td><td>5.85</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="1" height="14"></td><td>0.386</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="5" height="14"></td><td>7.72</td></tr>
<tr><td rowspan="15">projectedField rare 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="7" height="14"></td><td>0.0141</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="9" height="14"></td><td>0.0166</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="10" height="14"></td><td>0.0195</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="9" height="14"></td><td>0.0181</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="14" height="14"></td><td>0.0264</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="7" height="14"></td><td>0.0135</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="10" height="14"></td><td>0.0189</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="7" height="14"></td><td>0.0141</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.697</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="9" height="14"></td><td>0.0165</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="9" height="14"></td><td>0.0176</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="10" height="14"></td><td>0.0186</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="18" height="14"></td><td>0.0349</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="8" height="14"></td><td>0.0164</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="14" height="14"></td><td>0.0269</td></tr>
<tr><td rowspan="15">projectedField rare 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="9" height="14"></td><td>0.0205</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="13" height="14"></td><td>0.0276</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="18" height="14"></td><td>0.0397</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="10" height="14"></td><td>0.0208</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="32" height="14"></td><td>0.0688</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="6" height="14"></td><td>0.014</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="12" height="14"></td><td>0.0257</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="8" height="14"></td><td>0.0184</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.78</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="11" height="14"></td><td>0.0247</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="18" height="14"></td><td>0.0389</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="13" height="14"></td><td>0.0274</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="21" height="14"></td><td>0.0457</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="16" height="14"></td><td>0.0349</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="15" height="14"></td><td>0.0319</td></tr>
<tr><td rowspan="15">projectedField rare 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="63" height="14"></td><td>0.834</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="199" height="14"></td><td>2.62</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="167" height="14"></td><td>2.2</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="24" height="14"></td><td>0.311</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>4.75</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="2" height="14"></td><td>0.0311</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="72" height="14"></td><td>0.947</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="64" height="14"></td><td>0.846</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="91" height="14"></td><td>1.2</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="83" height="14"></td><td>1.09</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="195" height="14"></td><td>2.57</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="89" height="14"></td><td>1.18</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="102" height="14"></td><td>1.34</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="208" height="14"></td><td>2.74</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="35" height="14"></td><td>0.459</td></tr>
<tr><td rowspan="15">projectedField always 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="4" height="14"></td><td>0.01</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="4" height="14"></td><td>0.0111</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="7" height="14"></td><td>0.0165</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="8" height="14"></td><td>0.0191</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="12" height="14"></td><td>0.0294</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="4" height="14"></td><td>0.00867</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="7" height="14"></td><td>0.0163</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="4" height="14"></td><td>0.00954</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.889</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="5" height="14"></td><td>0.0121</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="5" height="14"></td><td>0.0119</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="7" height="14"></td><td>0.0161</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="12" height="14"></td><td>0.0308</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="5" height="14"></td><td>0.0114</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="12" height="14"></td><td>0.0305</td></tr>
<tr><td rowspan="15">projectedField always 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="10" height="14"></td><td>0.0242</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="10" height="14"></td><td>0.0251</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="22" height="14"></td><td>0.0553</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="26" height="14"></td><td>0.0632</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="51" height="14"></td><td>0.126</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="5" height="14"></td><td>0.0116</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="19" height="14"></td><td>0.0463</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="10" height="14"></td><td>0.0245</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>0.885</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="12" height="14"></td><td>0.0293</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="13" height="14"></td><td>0.0308</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="20" height="14"></td><td>0.0489</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="25" height="14"></td><td>0.0609</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="12" height="14"></td><td>0.0297</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="41" height="14"></td><td>0.1</td></tr>
<tr><td rowspan="15">projectedField always 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="61" height="14"></td><td>0.181</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="68" height="14"></td><td>0.199</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="147" height="14"></td><td>0.434</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="190" height="14"></td><td>0.559</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>1.06</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="13" height="14"></td><td>0.0394</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="123" height="14"></td><td>0.363</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="68" height="14"></td><td>0.2</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="336" height="14"></td><td>0.99</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="70" height="14"></td><td>0.207</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="81" height="14"></td><td>0.239</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="136" height="14"></td><td>0.399</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="116" height="14"></td><td>0.343</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="80" height="14"></td><td>0.237</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="273" height="14"></td><td>0.805</td></tr>
<tr><td rowspan="15">projectedField always 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="65" height="14"></td><td>2.09</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="94" height="14"></td><td>3.03</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="133" height="14"></td><td>4.3</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="183" height="14"></td><td>5.9</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>11.6</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="11" height="14"></td><td>0.347</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="110" height="14"></td><td>3.55</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="68" height="14"></td><td>2.18</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="78" height="14"></td><td>2.5</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="67" height="14"></td><td>2.17</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="79" height="14"></td><td>2.54</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="129" height="14"></td><td>4.16</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="101" height="14"></td><td>3.27</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="86" height="14"></td><td>2.78</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="260" height="14"></td><td>8.37</td></tr>
<tr><td rowspan="15">projectedField rare + local 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="3" height="14"></td><td>0.00876</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="4" height="14"></td><td>0.0128</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.0139</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="4" height="14"></td><td>0.0139</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="7" height="14"></td><td>0.023</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00921</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="4" height="14"></td><td>0.0138</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="3" height="14"></td><td>0.0087</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.16</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="4" height="14"></td><td>0.0113</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="4" height="14"></td><td>0.0115</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="4" height="14"></td><td>0.0132</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="9" height="14"></td><td>0.0274</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="4" height="14"></td><td>0.0116</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="8" height="14"></td><td>0.0244</td></tr>
<tr><td rowspan="15">projectedField rare + local 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="4" height="14"></td><td>0.013</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="7" height="14"></td><td>0.0244</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="9" height="14"></td><td>0.0291</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="6" height="14"></td><td>0.0186</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="14" height="14"></td><td>0.046</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00997</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="6" height="14"></td><td>0.0184</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="4" height="14"></td><td>0.0118</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.18</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="5" height="14"></td><td>0.0168</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="8" height="14"></td><td>0.0271</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="6" height="14"></td><td>0.019</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="11" height="14"></td><td>0.0372</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="8" height="14"></td><td>0.0257</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="8" height="14"></td><td>0.0265</td></tr>
<tr><td rowspan="15">projectedField rare + local 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="16" height="14"></td><td>0.0526</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="48" height="14"></td><td>0.159</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="51" height="14"></td><td>0.167</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="14" height="14"></td><td>0.0478</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="84" height="14"></td><td>0.278</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="4" height="14"></td><td>0.0141</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="19" height="14"></td><td>0.0617</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="12" height="14"></td><td>0.0391</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.19</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="22" height="14"></td><td>0.0728</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="54" height="14"></td><td>0.179</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="22" height="14"></td><td>0.0716</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="36" height="14"></td><td>0.12</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="54" height="14"></td><td>0.179</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="15" height="14"></td><td>0.0497</td></tr>
<tr><td rowspan="15">projectedField rare + local 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="69" height="14"></td><td>0.499</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="294" height="14"></td><td>2.14</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="225" height="14"></td><td>1.64</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="49" height="14"></td><td>0.358</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>2.62</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="10" height="14"></td><td>0.0711</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="78" height="14"></td><td>0.567</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="65" height="14"></td><td>0.47</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="175" height="14"></td><td>1.27</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="99" height="14"></td><td>0.723</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="247" height="14"></td><td>1.8</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="96" height="14"></td><td>0.701</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="151" height="14"></td><td>1.1</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="293" height="14"></td><td>2.13</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="39" height="14"></td><td>0.286</td></tr>
<tr><td rowspan="15">projectedField stable + local 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="3" height="14"></td><td>0.00952</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="4" height="14"></td><td>0.0128</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="4" height="14"></td><td>0.0142</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="4" height="14"></td><td>0.014</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="6" height="14"></td><td>0.0219</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00918</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="4" height="14"></td><td>0.0141</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="2" height="14"></td><td>0.00892</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.29</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="3" height="14"></td><td>0.0116</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="4" height="14"></td><td>0.0128</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="4" height="14"></td><td>0.0136</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="8" height="14"></td><td>0.0275</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="3" height="14"></td><td>0.0115</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>0.0242</td></tr>
<tr><td rowspan="15">projectedField stable + local 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="4" height="14"></td><td>0.0127</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="7" height="14"></td><td>0.0235</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="8" height="14"></td><td>0.0281</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="4" height="14"></td><td>0.0157</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="12" height="14"></td><td>0.044</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00925</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="5" height="14"></td><td>0.0173</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="3" height="14"></td><td>0.0114</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.29</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="5" height="14"></td><td>0.0167</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="8" height="14"></td><td>0.0279</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="5" height="14"></td><td>0.0183</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="10" height="14"></td><td>0.0362</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="7" height="14"></td><td>0.0253</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>0.0246</td></tr>
<tr><td rowspan="15">projectedField stable + local 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="14" height="14"></td><td>0.0484</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="43" height="14"></td><td>0.154</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="45" height="14"></td><td>0.16</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="5" height="14"></td><td>0.0166</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="72" height="14"></td><td>0.258</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="3" height="14"></td><td>0.00967</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="14" height="14"></td><td>0.0484</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="14" height="14"></td><td>0.0486</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="360" height="14"></td><td>1.29</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="19" height="14"></td><td>0.0695</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="51" height="14"></td><td>0.181</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="17" height="14"></td><td>0.0615</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="32" height="14"></td><td>0.116</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="51" height="14"></td><td>0.181</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="7" height="14"></td><td>0.025</td></tr>
<tr><td rowspan="15">projectedField stable + local 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="66" height="14"></td><td>0.449</td></tr>
<tr><td>amadeus-it-group/tansu</td><td><img src="pngs/00bba7.png" alt="" width="300" height="14"></td><td>2.03</td></tr>
<tr><td>Angular Signals</td><td><img src="pngs/ff6900.png" alt="" width="230" height="14"></td><td>1.56</td></tr>
<tr><td>Compostate</td><td><img src="pngs/2b7fff.png" alt="" width="3" height="14"></td><td>0.018</td></tr>
<tr><td>MobX</td><td><img src="pngs/ad46ff.png" alt="" width="360" height="14"></td><td>2.44</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.00978</td></tr>
<tr><td>Pota</td><td><img src="pngs/e12afb.png" alt="" width="63" height="14"></td><td>0.425</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="77" height="14"></td><td>0.519</td></tr>
<tr><td>r3</td><td><img src="pngs/8e51ff.png" alt="" width="192" height="14"></td><td>1.3</td></tr>
<tr><td>Reactively</td><td><img src="pngs/efb100.png" alt="" width="101" height="14"></td><td>0.682</td></tr>
<tr><td>s-js</td><td><img src="pngs/7ccf00.png" alt="" width="271" height="14"></td><td>1.84</td></tr>
<tr><td>SolidJS</td><td><img src="pngs/00c951.png" alt="" width="88" height="14"></td><td>0.598</td></tr>
<tr><td>Svelte v5</td><td><img src="pngs/00bc7d.png" alt="" width="150" height="14"></td><td>1.02</td></tr>
<tr><td>Vue</td><td><img src="pngs/00b8db.png" alt="" width="307" height="14"></td><td>2.08</td></tr>
<tr><td>x-reactivity</td><td><img src="pngs/00a6f4.png" alt="" width="4" height="14"></td><td>0.0258</td></tr>
</table>

</details>

<!-- adapter:end -->

The native runner measures Alien Signals, Pico and Preact Signals Core on the same 57 workloads. It uses each library’s public API directly inside the timed code. Its six process blocks cover every ordering of the three libraries. The native charts show median times. The pairwise report includes intervals for all three library pairs. Adapter and native timings appear in separate reports because adapter calls can change the cost of a read or write. [Native results](results/published/native.md) · [Pairwise comparisons](results/published/native-pairs.csv) · [Native API choices](scripts/native/README.md)

<!-- native:start -->

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="3">Create signals</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.41</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="99" height="14"></td><td>0.113</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="151" height="14"></td><td>0.172</td></tr>
<tr><td rowspan="3">Diamond graph</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="348" height="14"></td><td>65.4</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="292" height="14"></td><td>54.8</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>67.6</td></tr>
<tr><td rowspan="3">Reverse 100 inputs</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0294</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="294" height="14"></td><td>0.024</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="236" height="14"></td><td>0.0193</td></tr>
<tr><td rowspan="3">Batch 100 writes</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="288" height="14"></td><td>0.0143</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="176" height="14"></td><td>0.00876</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0179</td></tr>
<tr><td rowspan="3">Shared field, 100 readers</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0845</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="61" height="14"></td><td>0.0143</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="209" height="14"></td><td>0.0491</td></tr>
</table>

<details><summary>Show 18 more original workloads</summary>

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="3">createComputations</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="224" height="14"></td><td>21.9</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="209" height="14"></td><td>20.4</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>35.2</td></tr>
<tr><td rowspan="3">updateSignals</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>229</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="219" height="14"></td><td>139</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="305" height="14"></td><td>194</td></tr>
<tr><td rowspan="3">avoidablePropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="355" height="14"></td><td>75.1</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="346" height="14"></td><td>73.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>76.2</td></tr>
<tr><td rowspan="3">broadPropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="337" height="14"></td><td>64.2</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="276" height="14"></td><td>52.5</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>68.5</td></tr>
<tr><td rowspan="3">deepPropagation</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>26.1</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="295" height="14"></td><td>21.4</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="353" height="14"></td><td>25.6</td></tr>
<tr><td rowspan="3">mux</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="324" height="14"></td><td>55.3</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="290" height="14"></td><td>49.5</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>61.4</td></tr>
<tr><td rowspan="3">repeatedObservers</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>10.3</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="331" height="14"></td><td>9.47</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="319" height="14"></td><td>9.14</td></tr>
<tr><td rowspan="3">triangle</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="326" height="14"></td><td>18.2</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="272" height="14"></td><td>15.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>20.1</td></tr>
<tr><td rowspan="3">unstable</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="312" height="14"></td><td>10.4</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="218" height="14"></td><td>7.28</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>12</td></tr>
<tr><td rowspan="3">molBench</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>12.4</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="357" height="14"></td><td>12.3</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="357" height="14"></td><td>12.3</td></tr>
<tr><td rowspan="3">cellx1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="166" height="14"></td><td>2.96</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="102" height="14"></td><td>1.82</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>6.43</td></tr>
<tr><td rowspan="3">cellx2500</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="207" height="14"></td><td>7.76</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="118" height="14"></td><td>4.44</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>13.5</td></tr>
<tr><td rowspan="3">2-10x5 - lazy80%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="345" height="14"></td><td>116</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="240" height="14"></td><td>80.8</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>121</td></tr>
<tr><td rowspan="3">6-10x10 - dyn25% - lazy80%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="339" height="14"></td><td>80</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="217" height="14"></td><td>51.2</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>85</td></tr>
<tr><td rowspan="3">4-1000x12 - dyn5%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="308" height="14"></td><td>177</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="203" height="14"></td><td>117</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>207</td></tr>
<tr><td rowspan="3">25-1000x5</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="316" height="14"></td><td>250</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="172" height="14"></td><td>136</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>285</td></tr>
<tr><td rowspan="3">3-5x500</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="308" height="14"></td><td>57.5</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="228" height="14"></td><td>42.5</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>67.1</td></tr>
<tr><td rowspan="3">6-100x15 - dyn50%</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="333" height="14"></td><td>111</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="252" height="14"></td><td>84</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>120</td></tr>
</table>

</details>

<details><summary>Show 34 more additional workloads</summary>

<table>
<tr><th>Workload</th><th>Library</th><th>Median time</th><th>Milliseconds</th></tr>
<tr><td rowspan="3">moveBetweenEffects</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="301" height="14"></td><td>0.0648</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="233" height="14"></td><td>0.0503</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0776</td></tr>
<tr><td rowspan="3">replaceEffect dispose first</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="293" height="14"></td><td>0.0284</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="103" height="14"></td><td>0.01</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0349</td></tr>
<tr><td rowspan="3">replaceEffect create first</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="226" height="14"></td><td>0.0199</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="99" height="14"></td><td>0.00874</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0317</td></tr>
<tr><td rowspan="3">hideAndShow</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="352" height="14"></td><td>0.0832</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="248" height="14"></td><td>0.0585</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.085</td></tr>
<tr><td rowspan="3">effectChurn write after dispose 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="236" height="14"></td><td>0.0923</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="153" height="14"></td><td>0.0601</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.141</td></tr>
<tr><td rowspan="3">effectChurn write before dispose 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="241" height="14"></td><td>0.133</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="118" height="14"></td><td>0.065</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.199</td></tr>
<tr><td rowspan="3">effectChurn write after dispose 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="244" height="14"></td><td>0.941</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="146" height="14"></td><td>0.564</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>1.39</td></tr>
<tr><td rowspan="3">effectChurn write before dispose 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="247" height="14"></td><td>1.33</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="114" height="14"></td><td>0.612</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>1.94</td></tr>
<tr><td rowspan="3">writesAfterChurn 0</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="286" height="14"></td><td>0.00369</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="349" height="14"></td><td>0.00451</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.00465</td></tr>
<tr><td rowspan="3">writesAfterChurn 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00631</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="288" height="14"></td><td>0.00505</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="276" height="14"></td><td>0.00484</td></tr>
<tr><td rowspan="3">writesAfterChurn 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00631</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="289" height="14"></td><td>0.00507</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="276" height="14"></td><td>0.00484</td></tr>
<tr><td rowspan="3">unobservedComputed 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="347" height="14"></td><td>0.0823</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="231" height="14"></td><td>0.0548</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0854</td></tr>
<tr><td rowspan="3">unobservedComputed 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00528</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="40" height="14"></td><td>0.000585</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="62" height="14"></td><td>0.000909</td></tr>
<tr><td rowspan="3">unobservedComputed 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.254</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="1" height="14"></td><td>0.000116</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="1" height="14"></td><td>0.000181</td></tr>
<tr><td rowspan="3">reorder 2</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0663</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="329" height="14"></td><td>0.0605</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="345" height="14"></td><td>0.0635</td></tr>
<tr><td rowspan="3">reorder 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.646</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="358" height="14"></td><td>0.643</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="305" height="14"></td><td>0.547</td></tr>
<tr><td rowspan="3">writesThenRead 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0194</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="160" height="14"></td><td>0.00862</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="301" height="14"></td><td>0.0162</td></tr>
<tr><td rowspan="3">repeatedBatchWrites 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="271" height="14"></td><td>0.13</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="184" height="14"></td><td>0.0884</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.173</td></tr>
<tr><td rowspan="3">writesThenRead 10000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.201</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="176" height="14"></td><td>0.0981</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="296" height="14"></td><td>0.165</td></tr>
<tr><td rowspan="3">projectedField rare 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0139</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="326" height="14"></td><td>0.0126</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="342" height="14"></td><td>0.0132</td></tr>
<tr><td rowspan="3">projectedField rare 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0202</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="232" height="14"></td><td>0.013</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="330" height="14"></td><td>0.0185</td></tr>
<tr><td rowspan="3">projectedField rare 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.804</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="13" height="14"></td><td>0.0289</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="358" height="14"></td><td>0.8</td></tr>
<tr><td rowspan="3">projectedField always 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00972</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="303" height="14"></td><td>0.00819</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="346" height="14"></td><td>0.00933</td></tr>
<tr><td rowspan="3">projectedField always 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="326" height="14"></td><td>0.0221</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="161" height="14"></td><td>0.0109</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.0244</td></tr>
<tr><td rowspan="3">projectedField always 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="299" height="14"></td><td>0.157</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="70" height="14"></td><td>0.0367</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.189</td></tr>
<tr><td rowspan="3">projectedField always 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="327" height="14"></td><td>1.87</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="56" height="14"></td><td>0.318</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>2.06</td></tr>
<tr><td rowspan="3">projectedField rare + local 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00862</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="350" height="14"></td><td>0.00837</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="357" height="14"></td><td>0.00854</td></tr>
<tr><td rowspan="3">projectedField rare + local 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0127</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="252" height="14"></td><td>0.00889</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="329" height="14"></td><td>0.0116</td></tr>
<tr><td rowspan="3">projectedField rare + local 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0502</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="87" height="14"></td><td>0.0121</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="229" height="14"></td><td>0.0319</td></tr>
<tr><td rowspan="3">projectedField rare + local 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="356" height="14"></td><td>0.504</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="37" height="14"></td><td>0.0518</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="360" height="14"></td><td>0.51</td></tr>
<tr><td rowspan="3">projectedField stable + local 1</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.00933</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="325" height="14"></td><td>0.00842</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="327" height="14"></td><td>0.00847</td></tr>
<tr><td rowspan="3">projectedField stable + local 10</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.0124</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="247" height="14"></td><td>0.00852</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="302" height="14"></td><td>0.0104</td></tr>
<tr><td rowspan="3">projectedField stable + local 100</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.047</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="65" height="14"></td><td>0.0085</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="208" height="14"></td><td>0.0272</td></tr>
<tr><td rowspan="3">projectedField stable + local 1000</td><td>Alien Signals</td><td><img src="pngs/fb2c36.png" alt="" width="360" height="14"></td><td>0.447</td></tr>
<tr><td>pico-js</td><td><img src="pngs/615fff.png" alt="" width="7" height="14"></td><td>0.00874</td></tr>
<tr><td>Preact Signals</td><td><img src="pngs/fd9a00.png" alt="" width="299" height="14"></td><td>0.371</td></tr>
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
