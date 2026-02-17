const { freeUrl } = require("../../extension/content.js");

describe("freeUrl", () => {
  it("converts the URLs correctly", () => {
    expect(freeUrl("https://medium.com/my-post")).toBe(
      "https://freedium-mirror.cfd/my-post",
    );
    expect(freeUrl("https://www.medium.com/my-post")).toBe(
      "https://freedium-mirror.cfd/my-post",
    );
    expect(freeUrl("https://some-subdomain.medium.com/my-post")).toBe(
      "https://freedium-mirror.cfd/my-post",
    );
    expect(
      freeUrl("https://medium.com/hackernoon/hello-world-79436a73e443"),
    ).toBe("https://freedium-mirror.cfd/hackernoon/hello-world-79436a73e443");
  });
});
