import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import { expect } from "chai";
import hre from "hardhat";
import { it } from "node:test";

const decimals = 8n;
const initialAnswer = 200000000n;

const MyMockV3AggregatorModule = buildModule(
  "MyMockV3AggregatorModule",
  (m) => {
    const myMockV3Aggregator = m.contract("MyMockV3Aggregator", [
      decimals,
      initialAnswer,
    ]);
    return { myMockV3Aggregator };
  }
);

it("should deploy MyMockV3Aggregator via module", async function () {
  const connection = await hre.network.connect();
  const { myMockV3Aggregator } = await connection.ignition.deploy(
    MyMockV3AggregatorModule
  );

  const decimalsFromContract = await myMockV3Aggregator.decimals();
  const answerFromContract = await myMockV3Aggregator.latestAnswer();

  expect(decimalsFromContract).to.equal(decimals);
  expect(answerFromContract).to.equal(initialAnswer);
});

it("should update answer in MyMockV3Aggregator", async function () {
  const connection = await hre.network.connect();
  const { myMockV3Aggregator } = await connection.ignition.deploy(
    MyMockV3AggregatorModule
  );

  const newAnswer = 250000000n;
  await myMockV3Aggregator.updateAnswer(newAnswer);
  const answerFromContract = await myMockV3Aggregator.latestAnswer();

  expect(answerFromContract).to.equal(newAnswer);
});
