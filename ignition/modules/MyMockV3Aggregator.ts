import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const decimals = 8n;
const initialAnswer = 200000000n;

export default buildModule("MyMockV3AggregatorModule", (m) => {
  const myMockV3Aggregator = m.contract("MyMockV3Aggregator", [
    decimals,
    initialAnswer,
  ]);

  m.call(myMockV3Aggregator, "updateAnswer", [250000000n]);

  return { myMockV3Aggregator };
});
