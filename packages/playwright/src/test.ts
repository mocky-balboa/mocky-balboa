import type { Client, ConnectOptions } from "@mocky-balboa/client";
import { test as base, type TestInfo, type TestType } from "@playwright/test";
import { createClient } from "./playwright.js";

/**
 * Extended test properties
 */
export interface MockyPlaywrightTest {
  /**
   * Connected instance of the client
   */
  mocky: Client;
  /**
   * Optional connection options for connecting to the Mocky Balboa server
   */
  mockyConnectOptions: Omit<ConnectOptions, "clientIdentifier"> & {
    /**
     * Custom function to generate the client identifier from the test info. By default, a random UUID is generated for each client instance. The client identifier is used by the server to route requests to the right client, enabling parallel mocking.
     *
     * The identifier must be unique across all tests running at the same time, and is sent as an HTTP header so must only contain printable ASCII characters. `testInfo.testId` alone is not unique when using `--repeat-each`, combine it with `testInfo.repeatEachIndex` and `testInfo.retry`.
     *
     * @returns A string to be used as the client identifier
     */
    clientIdentifier?: (testInfo: TestInfo) => string;
  };
}

// Type helpers for extracting generics from the TestType
type ExtractTestTypeGenerics<Type> =
  Type extends TestType<infer X, infer Y> ? [X, Y] : never;
type ExtractTestArgs<Type> =
  ExtractTestTypeGenerics<Type> extends [infer X, infer Y] ? X : never;
type ExtractWorkerArgs<Type> =
  ExtractTestTypeGenerics<Type> extends [infer X, infer Y] ? Y : never;

/**
 * Extend a base test derived from Playwright's test object. This function
 * allows you to extend a custom test object by passing it as an argument.
 */
export const extendTest = <TBaseTest extends typeof base>(
  baseTest: TBaseTest,
  mockyConnectOptions?: MockyPlaywrightTest["mockyConnectOptions"],
) =>
  baseTest.extend<MockyPlaywrightTest>({
    mockyConnectOptions: { ...mockyConnectOptions },
    mocky: async (
      { context, mockyConnectOptions: { clientIdentifier, ...connectOptions } },
      use,
      testInfo,
    ) => {
      const mocky = await createClient(context, {
        ...connectOptions,
        ...(clientIdentifier && {
          clientIdentifier: () => clientIdentifier(testInfo),
        }),
      });
      await use(mocky);
    },
  }) as unknown as TestType<
    ExtractTestArgs<TBaseTest> & MockyPlaywrightTest,
    ExtractWorkerArgs<TBaseTest> & {}
  >;

/**
 * Extend the base playwright test with the mocky property
 */
const test = extendTest(base);

export default test;
