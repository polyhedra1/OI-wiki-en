disqus:

## Before You Edit

First of all, thank you for your willingness to contribute to **OI Wiki**.

Before you start, please familiarize yourself with the contents of [How to Contribute](./intro/htc.md) and the [Style Guide](./intro/format.md) to avoid unnecessary trouble while editing.

After reading, please click the button below to start editing.

???+ note "Please Note"
    -   Please remember to append your GitHub ID in the correct format after the `author` field in the file header;
    -   According to Issue [#3061](https://github.com/OI-wiki/OI-wiki/issues/3061), your changes will now be merged via either Rebase or Squash depending on the quality of the commit message. Note that under the Squash method, you may be the author of the commit rather than the committer. Please keep this in mind.

<a id="btn-startedit" style="padding: 0.75em 1.25em; display: inline-block; line-height: 1; text-decoration: none; white-space: nowrap; cursor: pointer; border: 1px solid #6190e8; border-radius: 5px; background-color: #6190e8; color: #fff; outline: none; font-size: 0.75em;">Start Editing</a>

<script>
    function getQueryVariable(name, dft)
    {
        var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
        var r = window.location.search.substr(1).match(reg);
        if (r != null)
        {
            return unescape(r[2]);
        }
        return dft;
    }
    document.getElementById("btn-startedit").href = "https://github.com/OI-wiki/OI-wiki/edit/master/docs" + getQueryVariable("ref", "");
</script>
